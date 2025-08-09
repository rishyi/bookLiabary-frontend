import { useState } from 'react';
import { sendOverdueNotification } from '../services/notificationService';
import toast from 'react-hot-toast';

const OverdueNotificationForm = () => {
    const [formData, setFormData] = useState({
        email: '',
        readerName: '',
        bookTitle: '',
        dueDate: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await sendOverdueNotification(formData);
            toast.success('✅ Email sent successfully!');
            setFormData({
                email: '',
                readerName: '',
                bookTitle: '',
                dueDate: '',
            });
        } catch (err) {
            console.error('❌ Error sending email:', err);
            toast.error('❌ Failed to send email!');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-lg p-8 rounded-2xl shadow-xl bg-white/10 backdrop-blur-lg border border-gray-700 space-y-6"
            >
                <h2 className="text-3xl font-extrabold text-center text-white">
                     Send Notification 📤
                </h2>
                <p className="text-center text-gray-300 text-sm">
                    Send a friendly reminder for overdue books.
                </p>

                {/* Row 1 - Email + Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Reader Email"
                        className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                    />
                    <input
                        type="text"
                        name="readerName"
                        value={formData.readerName}
                        onChange={handleChange}
                        placeholder="Reader Name"
                        className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                    />
                </div>

                {/* Row 2 - Book Title */}
                <input
                    type="text"
                    name="bookTitle"
                    value={formData.bookTitle}
                    onChange={handleChange}
                    placeholder="Book Title"
                    className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                />

                {/* Row 3 - Due Date */}
                <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                />

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-all duration-300"
                >
                    🚀 Send Notification
                </button>
            </form>
        </div>
    );
};

export default OverdueNotificationForm;
