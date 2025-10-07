import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete, MdOutlineAddBox } from "react-icons/md";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/books") // Make sure your backend runs on port 5000
      .then((res) => {
        setBooks(res.data.data || []); // Access the 'data' array
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Books List</h1>
        <Link
          to="/books/create"
          className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <MdOutlineAddBox className="mr-2" /> Add New Book
        </Link>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading books...</p>
      ) : books.length === 0 ? (
        <p className="text-center text-gray-500">No books found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg shadow-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border-b text-left">#</th>
                <th className="px-4 py-2 border-b text-left">Title</th>
                <th className="px-4 py-2 border-b text-left">Author</th>
                <th className="px-4 py-2 border-b text-left">Publish Year</th>
                <th className="px-4 py-2 border-b text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {books.map((book, index) => (
                <tr
                  key={book._id || index}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 border-b">{index + 1}</td>
                  <td className="px-4 py-3 border-b">{book.title}</td>
                  <td className="px-4 py-3 border-b">{book.author}</td>
                  <td className="px-4 py-3 border-b">{book.publishYear}</td>
                  <td className="px-4 py-3 border-b text-center">
                    <div className="flex justify-center space-x-3">
                      <Link
                        to={`/books/details/${book._id}`}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <BsInfoCircle size={20} />
                      </Link>
                      <Link
                        to={`/books/edit/${book._id}`}
                        className="text-green-500 hover:text-green-700"
                      >
                        <AiOutlineEdit size={20} />
                      </Link>
                      <Link
                        to={`/books/delete/${book._id}`}
                        className="text-red-500 hover:text-red-700"
                      >
                        <MdOutlineDelete size={20} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Home;
