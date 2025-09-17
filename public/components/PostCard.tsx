"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface PostCardProps {
  id: number;
  title: string;
  body: string;
}

const PostCard = ({ id, title, body }: PostCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      className="bg-gradient-to-r from-[#4c839e] to-[#272c27] text-white rounded-xl shadow-md p-6 flex flex-col justify-between"
    >
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-gray-200 mt-2 line-clamp-3">{body}</p>
      <Link
        href={`/posts/${id}`}
        className="mt-4 inline-block text-sm font-medium text-[#f5f7fa] hover:text-gray-300 transition-colors"
      >
        Read More →
      </Link>
    </motion.div>
  );
};

export default PostCard;
