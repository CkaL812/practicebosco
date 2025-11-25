import {Header} from './components/Header.jsx';
import {Footer} from './components/Footer.jsx';

import {About} from './pages/About.jsx';
import {Home} from './pages/home.jsx';

import {useState} from 'react';

export function App() {

    const [currentPage, setCurrentPage] = useState('home');
    return (
        <div className="flex-1 max-w-4xl mx-auto px-4 py-12"> 
            <Header
                activePage = {currentPage}
                onNavigate = {(page) => setCurrentPage (page)} 
            />

            <main className="flex-1 max-w-4xl mx-auto px-4 py-12">
                {currentPage === 'home' && <Home />}
                {currentPage === 'about' && <About />}
            </main>
            <Footer />
        </div>
    )

}