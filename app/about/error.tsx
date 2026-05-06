"use client";

import { useRouter } from "next/navigation";

const ErrorPage = ({ error, reset }: { error: Error; reset: () => void }) => {
  const router = useRouter();
  return (
    <div>
      <h1>This is error page.</h1>
      <p>{error.message}</p>
      <button
        className="p-2.5 m-4 bg-red-600"
        onClick={() => {
          reset();
          router.refresh();
        }}
      >
        Try again
      </button>
    </div>
  );
};

export default ErrorPage;
