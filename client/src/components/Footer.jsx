import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-0">
      
      <div className="max-w-7xl mx-auto px-6 py-14">
        
        <div className="grid md:grid-cols-4 gap-10">
          
          {/* BRAND */}
          <div>
            <h3 className="text-white text-xl font-bold">
              LocalBoost AI
            </h3>
            <p className="mt-3 text-sm text-gray-400">
              Connecting local service experts with people who need fast and reliable help.
            </p>
          </div>

          {/* PLATFORM */}
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/browse" className="hover:text-white">Browse</Link></li>
              <li><a href="#" className="hover:text-white">How it works</a></li>
            </ul>
          </div>

          {/* USERS */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Users</h4>
            <ul className="space-y-2 text-sm">
              {/* <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li><Link to="/signup" className="hover:text-white">Signup</Link></li> */}
              <li><Link to="/post-request" className="hover:text-white">Post Request</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white">Privacy Policy</a></li>
              <li><a className="hover:text-white">Terms</a></li>
              <li><a className="hover:text-white">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © 2026 LocalBoost AI. Built for local service discovery.
        </div>

      </div>
    </footer>
  );
}