import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Contact Us</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Address</h3>
                  <p className="text-gray-600">
                    8-1-423/11, Teja Colony Main Rd,<br />
                    Alkapoor Twp Main Rd,<br />
                    near 7 Tombs Road,<br />
                    Hyderabad, Telangana 500104
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <p className="text-gray-600">9533732344</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-gray-600">irfanali55@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Business Hours</h3>
                  <p className="text-gray-600">
                    Monday - Saturday: 9:00 AM - 8:00 PM<br />
                    Sunday: 10:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">About Arham Stationary & Disposal</h2>
            <p className="text-gray-700 mb-4">
              Welcome to Arham Stationary & Disposal, your trusted partner for all your 
              stationery and disposable product needs. We have been serving customers in 
              Hyderabad and beyond with quality products and excellent service.
            </p>
            <p className="text-gray-700 mb-4">
              Our wide range of products includes office supplies, writing instruments, 
              paper products, and disposable items. We are committed to providing 
              competitive prices and fast delivery to ensure customer satisfaction.
            </p>
            <p className="text-gray-700">
              Whether you're looking for everyday office supplies or bulk orders for your 
              business, we've got you covered. Visit our store or shop online for a 
              convenient shopping experience.
            </p>
          </div>
        </div>

        <div className="mt-8 bg-blue-600 text-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Visit Our Store</h2>
          <p className="text-lg mb-4">
            We welcome walk-in customers at our store location. Our friendly staff is 
            ready to assist you with all your stationery and disposable needs.
          </p>
          <p className="text-blue-100">
            Looking for something specific? Give us a call and we'll be happy to help!
          </p>
        </div>
      </div>
    </div>
  )
}

export default Contact

