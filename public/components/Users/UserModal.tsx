"use client";

import { motion, AnimatePresence } from "framer-motion";

interface UserModalProps {
  user: {
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
    company: { name: string };
    address: { city: string };
  };
  onClose: () => void;
}

const UserModal = ({ user, onClose }: UserModalProps) => {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4">{user.name}</h2>
          <p className="text-gray-700">
            <span className="font-semibold">Email:</span> {user.email}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Phone:</span> {user.phone}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Website:</span> {user.website}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Company:</span> {user.company?.name}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">City:</span> {user.address?.city}
          </p>

          <button
            onClick={onClose}
            className="mt-6 w-full bg-gradient-to-r from-[#4c839e] to-[#272c27] text-white py-2 rounded-lg hover:opacity-90 transition"
          >
            Close
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default UserModal;
