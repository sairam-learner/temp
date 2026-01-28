import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Featured from './components/Featured';
import Footer from './components/Footer';
import Login from './components/Login';
import CreateAccount from './components/CreateAccount';
import MockPage from './components/MockPage';
import PaperDetail from './components/PaperDetail';
import { mockPapers } from './data';

function Home({ papers, onSearch }) {
  return (
    <>
      <Hero onSearch={onSearch} />
      <Featured papers={papers} title="Featured Content" />
    </>
  );
}

function SearchResults({ papers }) {
  return (
    <>
      <div style={{ padding: '20px 0', background: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
        <div className="container">
          <h2 style={{ fontSize: '20px', color: '#333' }}>Search Results</h2>
        </div>
      </div>
      <Featured papers={papers} title={`${papers.length} Results Found`} />
    </>
  );
}

function App() {
  const [papers, setPapers] = useState(mockPapers);
  const [searchResults, setSearchResults] = useState(mockPapers);

  const handleSearch = (term, category) => {
    // Basic mock filtering
    const results = papers.filter(paper => {
      const matchTerm = paper.title.toLowerCase().includes(term.toLowerCase()) ||
        paper.abstract.toLowerCase().includes(term.toLowerCase());
      const matchCategory = category === 'All' || paper.type.includes(category); // "Journal Article", "Conference Paper" etc usually contain the category name or map it

      // Better mocking for specific categories if they don't match exactly
      let strictCategoryMatch = matchCategory;
      if (category === 'Books') strictCategoryMatch = paper.type === 'Book';
      if (category === 'Conferences') strictCategoryMatch = paper.type.includes('Conference');
      if (category === 'Journals') strictCategoryMatch = paper.type.includes('Journal') || paper.type.includes('Magazine');

      return matchTerm && (category === 'All' ? true : strictCategoryMatch);
    });
    setSearchResults(results);
    // In a real app we would navigate string query params, but here we just update state 
    // and rely on the UI to show results. We can force navigation in the Hero component 
    // or wrapper, but for now let's just render the "Home" with filtered results 
    // or navigate to a results page if we were using a real URL structure.
    // To make it simple I will use a local state 'searchResults' and pass it to Home if we are there.
  };

  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Header />
          <Routes>
            <Route path="/" element={<Home papers={searchResults} onSearch={handleSearch} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="/document/:id" element={<PaperDetail />} />
            <Route path="/settings" element={<MockPage title="My Settings" />} />
            <Route path="/help" element={<MockPage title="Help & Support" />} />
            <Route path="/institutional" element={<MockPage title="Institutional Sign In" />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );

}

export default App;
