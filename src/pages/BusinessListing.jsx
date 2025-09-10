// IMPORT AREA
import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:1337"; // Strapi backend

export default function BusinessListing() {
  const [businessList, setBusinessList] = useState([]);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/businesses?pagination[page]=1&pagination[pageSize]=100`)
      .then((response) => {
        console.log("API Response:", response?.data?.data);
        setBusinessList(response?.data?.data || []); // Null check
      })
      .catch((error) => {
        console.error("API Error:", error);
      });
  }, []);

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
    </div>
  );
}
