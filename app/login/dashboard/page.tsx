export default function DashboardPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-lg text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Selamat Datang di Dashboard
        </h1>
        <p className="text-gray-600">
          Anda berhasil masuk ke dalam sistem menggunakan integrasi Next.js dan API Laravel.
        </p>
      </div>
    </main>
  );
}