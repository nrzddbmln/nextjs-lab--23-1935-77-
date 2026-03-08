function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function SlowData() {
  await wait(3000);

  return (
    <div className="mt-6 p-4 border rounded-lg bg-gray-50">
      <h2 className="text-xl font-semibold">Extra Data</h2>
      <p className="text-gray-600 mt-2">
        This content was delayed and streamed in using React Suspense.
      </p>
    </div>
  );
}