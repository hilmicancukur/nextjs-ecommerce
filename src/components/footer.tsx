export default function Footer(){
  return (
    <>
      <footer className="bg-white border-t border-gray-200 mt-10">
        <div className="container mx-auto px-3 py-8 text-center">
          <div className="text-lg md:text-2xl font-bold bg-gradient-to-r from-black to-blue-600 bg-clip-text text-transparent">
            nextjs-ecommerce
          </div>
          <p className="text-gray-500 text-sm mt-2">
            © {new Date().getFullYear()} Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </>
  )
}