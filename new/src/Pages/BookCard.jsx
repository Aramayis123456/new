import { useState } from 'react';

const BookCard = () => {
    const [inputValue, setInputValue] = useState("");
    const [posts, setPosts] = useState([]);

    // ✅ 1. Գրառում ավելացնելու ֆունկցիա
    const handleSubmit = () => {
        if (inputValue.trim() !== "") {
            const newPost = {
                id: Date.now(),
                text: inputValue
            };
            setPosts([...posts, newPost]);
            setInputValue("");
        }
    };

    // ✅ 2. Գրառում ջնջելու ֆունկցիա
    const handleDelete = (postId) => {
        const updatedPosts = posts.filter(post => post.id !== postId);
        setPosts(updatedPosts); // Թարմացնում ենք state-ը
    };

    return (
        <div className={"h-full w-full flex flex-col justify-center items-center"}>

            {/* Input Section */}
            <div className={"h-[20%] w-[70%] border border-solid flex flex-col justify-center items-center"}>
                <input
                    type="text"
                    className={"h-[25%] w-[90%] border border-solid mb-[1%]"}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter your post..."
                />
                <button className={"cursor-pointer"} onClick={handleSubmit}>
                    Submit
                </button>
            </div>
            <div className={"h-[60%] w-[70%] border border-solid overflow-y-auto p-4"}>
                {posts.length === 0 ? (
                    <p className="text-center text-gray-500">No posts yet. Add your first post!</p>
                ) : (
                    posts.map(post => (
                        <div key={post.id} className="border-b py-2 flex justify-between items-center">
                            <span>{post.text}</span>
                            <button
                                onClick={() => handleDelete(post.id)}
                                className="text-red-500 hover:text-red-700 font-medium py-1 px-3 rounded"
                            >
                                X
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default BookCard;