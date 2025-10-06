import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../Utility/addToDb";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
const MySwal = withReactContent(Swal)

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);

  const {
    bookName,
    author,
    image,
    category,
    review,
    totalPages,
    rating,
    tags,
    publisher,
    yearOfPublishing,
  } = singleBook;

  const handleMarkAsRead = id =>{
    //Store with id
    //where to store
    //array or collection
    //if book already exist then show a alert
    //if book not exist then push in the collection or array

    MySwal.fire({
        title: "Good job!",
        text: "Book added readList!",
        icon: "success"
    });

    addToStoredDB(id)
  }
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-10 items-center bg-white rounded-3xl p-8 shadow-md">
        {/* Left Section: Book Image */}
        <div className="bg-gray-50 rounded-2xl flex justify-center items-center p-6">
          <img
            src={image}
            alt={bookName}
            className="max-h-[400px] object-contain"
          />
        </div>

        {/* Right Section: Book Info */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800">{bookName}</h2>
          <p className="text-gray-600 mt-2 text-sm">By : {author}</p>
          <p className="mt-3 font-medium text-gray-800">{category}</p>

          <hr className="my-4 border-gray-200" />

          {/* Review */}
          <div className="text-sm text-gray-600 leading-relaxed">
            <p>
              <span className="font-semibold text-gray-800">Review :</span>{" "}
              {review}
            </p>
          </div>

          {/* Tags */}
          <div className="mt-4">
            <p className="font-medium text-gray-800 mb-2">Tag</p>
            <div className="flex flex-wrap gap-2">
              {tags?.map((tag, index) => (
                <span
                  key={index}
                  className="bg-green-100 text-green-600 text-xs font-medium px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Book Info Grid */}
          <div className="mt-6 text-sm text-gray-700 space-y-2">
            <p>
              Number of Pages:{" "}
              <span className="font-semibold">{totalPages}</span>
            </p>
            <p>
              Publisher:{" "}
              <span className="font-semibold">{publisher}</span>
            </p>
            <p>
              Year of Publishing:{" "}
              <span className="font-semibold">{yearOfPublishing}</span>
            </p>
            <p>
              Rating: <span className="font-semibold">{rating}</span>
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <button onClick={() => handleMarkAsRead(id)} className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-all">
              Read
            </button>
            <button className="px-6 py-2 bg-blue-100 text-blue-600 font-medium rounded-lg hover:bg-blue-200 transition-all">
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
