// IMPORT AREA
import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:1337"; // Strapi backend

export default function BusinessListing() {
  const [businessList, setBusinessList] = useState([]);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [page, setPage] = useState(1); //  current page track karne ke liye
  const [loading, setLoading] = useState(false);

  //  Function to fetch businesses
  const fetchBusinesses = async (pageNumber) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${BASE_URL}/api/businesses?pagination[page]=${pageNumber}&pagination[pageSize]=20`
      );
      const newData = response?.data?.data || [];

      // append new data with old data
      setBusinessList((prev) => [...prev, ...newData]);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchBusinesses(page);
  }, []);

  //  Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight; 
      const fullHeight = document.documentElement.scrollHeight;

      const scrolled = (scrollTop / (fullHeight - windowHeight)) * 100;
      const percent = Math.round(scrolled);
      setScrollPercent(percent);

     
      if (percent >= 60 && !loading) {
        setPage((prevPage) => prevPage + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // cleanup
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  //  when page changes, fetch new businesses
  useEffect(() => {
    if (page > 1) {
      fetchBusinesses(page);
    }
  }, [page]);

  return (
    <div>
      <h3 className="mb-3">Business List</h3>
      <ul className="list-group">
        {businessList.length > 0 ? (
          businessList.map((cv) => (
            <li key={cv.id} className="list-group-item">
              {cv.name || "No Name"}
            </li>
          ))
        ) : (
          <li className="list-group-item">No businesses found</li>
        )}
      </ul>

      {loading && <p className="text-center">Loading more...</p>}
    </div>
  );
}
