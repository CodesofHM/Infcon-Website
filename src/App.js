import './App.css';
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./Components/Index";
import { ContentProvider } from "./context/ContentContext";
import ErrorBoundary from "./Components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ContentProvider>
          <div className="App">
            <Router>
              <Routes>
                <Route path="/" element={<Index/>} />
              </Routes>
            </Router>
          </div>
        </ContentProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
