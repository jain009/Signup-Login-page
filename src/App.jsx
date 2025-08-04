import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import { useUser } from '@clerk/clerk-react';

export default function App() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-gradient-to-tr from-purple-200 to-pink-100 flex flex-col items-center justify-center p-4">
      <header className="w-full max-w-2xl bg-white p-6 rounded-xl shadow-lg flex justify-between items-center">
        <h1 className="text-2xl font-bold text-purple-700">Clerk Auth App</h1>
        <div>
          <SignedOut>
            <SignInButton>
              <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition">Sign In</button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </header>

      <main className="mt-12 text-center">
        <SignedIn>
          <h2 className="text-lg font-semibold text-gray-800">
            Welcome, {user?.firstName} {user?.lastName}
          </h2>
          <p className="text-gray-600 mt-2">Email: {user?.primaryEmailAddress?.emailAddress}</p>
        </SignedIn>

        <SignedOut>
          <p className="text-gray-500 mt-4">Please sign in to continue.</p>
        </SignedOut>
      </main>
    </div>
  );
}
