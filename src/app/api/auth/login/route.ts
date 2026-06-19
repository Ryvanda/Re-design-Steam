import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Dummy validation
    if (email === 'user@test.com' && password === 'password123') {
      return NextResponse.json(
        { 
          success: true, 
          user: { 
            id: '1', 
            name: 'Demo User', 
            email: 'user@test.com',
            avatar: '/dummy-avatar.png',
            balance: 150.00
          } 
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Invalid credentials. Use user@test.com / password123' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Bad request' },
      { status: 400 }
    );
  }
}
