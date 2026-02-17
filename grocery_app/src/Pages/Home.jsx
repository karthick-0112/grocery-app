import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Top Offer Bar */}
      <div className="bg-yellow-400 text-center py-2 font-semibold">
        🎉 Get 20% OFF on first order! Use code FRESH20
      </div>

      {/* Hero Section */}
      <section className="bg-green-600 text-white text-center py-20">
        <h1 className="text-4xl font-bold mb-4">
          Fresh Groceries Delivered to Your Home
        </h1>
        <p className="mb-6">
          Buy fresh vegetables, fruits & daily essentials
        </p>
        <Link
          to="/product"
          className="bg-white text-green-600 px-6 py-3 rounded font-semibold"
        >
          Shop Now
        </Link>
      </section>

      {/* Category Cards */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {/* Vegetables Card */}
        <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e"
            alt="Vegetables Offer"
            className="h-44 w-full object-cover"
          />
          <div className="p-4 text-center">
            <h3 className="font-bold text-lg">Fresh Vegetables</h3>
            <p className="text-green-600">Up to 30% OFF</p>
             <Link to="/product">
          <button>See More</button>
          </Link>
          </div>
         
        </div>

        {/* Dairy Card */}
        <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <div className="h-44 bg-gray-50 flex items-center justify-center">
            <img
              src="https://img.freepik.com/premium-vector/healthy-milk-illustration_23-2151876346.jpg"
              alt="Dairy Offer"
              className="h-full object-contain p-4"
            />
          </div>
          <div className="p-4 text-center">
            <h3 className="font-bold text-lg">Dairy Products</h3>
            <p className="text-green-600">Flat 15% OFF</p>
            
          <Link to="/product">
          <button>See More</button>
          </Link>
          </div>
        </div>


         <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
          <div className="h-44 bg-gray-50 flex items-center justify-center">
                 <img
        src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjEQb6LSmiaCty1A248vAo1A9s-onF-5MKZaa3d66KF_Xo2ePn7n7CvCA7JRUc0qIHa0iXnMpd669o88pEbGawNjnPWNtt-1fOhT_hj_ZkYSciCKRTss1EK5CM9QvnuP-y0oGNrBcG0z87-PI15ptwN3Rj3FexUmfY2tmm6PxpRz0YMhQimRJVJ-EJN/w1200-h630-p-k-no-nu/Seasonal-Fruits.jfif"
        alt="Fruits Offer"
        className="h-40 w-full object-cover"
      />

          </div>
          <div className="p-4 text-center">
            <h3 className="font-bold text-lg">Seasonal Friuts</h3>
            <p className="text-green-600">Flat 15% OFF</p>
            
          <Link to="/product">
          <button>See More</button>
          </Link>
          </div>
        </div>

      </section>

    </div>
  );
};

export default Home;
