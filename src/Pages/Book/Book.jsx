import React from "react";
import { Link } from "react-router";
import Star from "../../assets/star.png"; // Your star image path

const Book = ({ singleBook }) => {
    const { bookName, author, image, category, rating, tags,bookId } = singleBook;

    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 w-80 bg-white">

                <div className="bg-gray-50 rounded-xl p-6 flex justify-center items-center">
                    <img
                        src={image}
                        alt={bookName}
                        className="h-40 object-contain"
                    />
                </div>


                <div className="flex flex-wrap gap-2 mt-4">
                    {tags?.map((tag, index) => (
                        <span
                            key={index}
                            className="bg-green-100 text-green-600 text-xs font-medium px-3 py-1 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-800 mt-3">{bookName}</h3>
                <p className="text-sm text-gray-500 mb-2">By : {author}</p>

                {/* Divider */}
                <hr className="my-2 border-gray-200" />

                {/* Category & Rating */}
                <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-gray-700">{category}</p>

                    <div className="flex items-center gap-1">
                        <span className="text-sm font-semibold text-gray-800">
                            {rating.toFixed(2)}
                        </span>
                        <img src={Star} alt="star" className="w-4 h-4 object-contain" />
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;
