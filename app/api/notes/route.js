
import dbConnect from '@/lib/db';
import Note from '@/lib/models/Note';
import { verifyToken } from '@/lib/auth';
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

    // Extract query parameters
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get('page')) || 1;
    const limit = parseInt(url.searchParams.get('limit')) || 10;
    const search = url.searchParams.get('search') || '';
    const isFavorite = url.searchParams.get('isFavorite'); // 'true' or undefined
    const isDeleted = url.searchParams.get('isDeleted');   // 'true' or undefined
    const isDraft = url.searchParams.get('isDraft');       // 'true' or undefined
    const sort = url.searchParams.get('sort') || 'newest';

    const skip = (page - 1) * limit;

    // Build query
    const query = { userId: decoded.userId };
    
    // Safety check: by default, don't show deleted notes unless asking for them
    if (isDeleted === 'true') {
      query.isDeleted = true;
    } else {
      // Show if isDeleted is false OR if the field doesn't exist (legacy data)
      query.isDeleted = { $ne: true };
    }

    if (isFavorite === 'true') {
      query.isFavorite = true;
    }

    if (isDraft === 'true') {
      query.isDraft = true;
    } else if (isDraft === 'false') {
      query.isDraft = false;
    } 
    // If isDraft undefined, we might show both, or usually main list shows only non-drafts? 
    // Let's assume main list excludes drafts unless specified.
    if (!isDraft && !isDeleted) {
       // Optional: Decide default behavior. For now show all non-deleted including drafts?
       // Let's default to: if not specified, show everything mixed or maybe separate?
       // Usually drafts are separate. Let's make it flexible.
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Sort options
    let sortOption = {};
    if (sort === 'newest') sortOption = { createdAt: -1 };
    else if (sort === 'oldest') sortOption = { createdAt: 1 };
    else if (sort === 'updated') sortOption = { updatedAt: -1 };
    else if (sort === 'title') sortOption = { title: 1 };

    const notes = await Note.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const total = await Note.countDocuments(query);

    return NextResponse.json({ 
      success: true, 
      data: notes,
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

    const { title, content, tags, isDraft } = await req.json();

    await dbConnect();
    const note = await Note.create({
      userId: decoded.userId,
      title,
      content,
      tags,
      isDraft: !!isDraft // Support creating directly as draft
    });

    return NextResponse.json({ success: true, data: note }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}
