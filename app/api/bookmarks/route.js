
import dbConnect from '@/lib/db';
import Bookmark from '@/lib/models/Bookmark';
import { verifyToken } from '@/lib/auth';
import { fetchTitle } from '@/lib/fetchTitle';
import { NextResponse } from 'next/server';

export async function GET(req) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    await dbConnect();

    // Query Params
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get('page')) || 1;
    const limit = parseInt(url.searchParams.get('limit')) || 10;
    const search = url.searchParams.get('search') || '';
    const isFavorite = url.searchParams.get('isFavorite');
    const isDeleted = url.searchParams.get('isDeleted');
    
    const skip = (page - 1) * limit;

    const query = { userId: decoded.userId };

    if (isDeleted === 'true') {
      query.isDeleted = true;
    } else {
      // Show if isDeleted is false OR if the field doesn't exist (legacy data)
      query.isDeleted = { $ne: true };
    }

    if (isFavorite === 'true') {
      query.isFavorite = true;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { url: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const bookmarks = await Bookmark.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Bookmark.countDocuments(query);

    return NextResponse.json({ 
      success: true, 
      data: bookmarks,
       pagination: {
        total,
        page,
        pages: Math.ceil(total / limit)
      }
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    let { url, title, description, tags, isFavorite } = await req.json();

    if (!url.startsWith('http')) {
      url = 'https://' + url;
    }

    if (!title) {
      title = await fetchTitle(url);
    }

    await dbConnect();
    const bookmark = await Bookmark.create({
      userId: decoded.userId,
      url,
      title,
      description,
      tags,
      isFavorite: !!isFavorite
    });

    return NextResponse.json({ success: true, data: bookmark }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}
