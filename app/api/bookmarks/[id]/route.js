
import dbConnect from '@/lib/db';
import Bookmark from '@/lib/models/Bookmark';
import { verifyToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req, { params }) {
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

    const { id } = await params;
    await dbConnect();

    const bookmark = await Bookmark.findOne({ _id: id, userId: decoded.userId });

    if (!bookmark) {
      return NextResponse.json({ message: 'Bookmark not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: bookmark }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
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

    const { id } = await params;
    const updateData = await req.json();

    await dbConnect();
    const bookmark = await Bookmark.findOneAndUpdate(
      { _id: id, userId: decoded.userId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!bookmark) {
      return NextResponse.json({ message: 'Bookmark not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: bookmark }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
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

    const { id } = await params;

    await dbConnect();
    const bookmark = await Bookmark.findOneAndDelete({ _id: id, userId: decoded.userId });

    if (!bookmark) {
      return NextResponse.json({ message: 'Bookmark not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Bookmark deleted' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Server Error', error: error.message }, { status: 500 });
  }
}
