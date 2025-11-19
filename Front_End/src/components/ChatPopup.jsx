import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/ChatPopup.css";

const ChatPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [chatLog, setChatLog] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    const [buyers, setBuyers] = useState([]);
    const [selectedBuyerId, setSelectedBuyerId] = useState("");

    // Get user info from localStorage
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const userId = user.userId;
    const userRole = user.role;
    const fullName = user.fullName;

    // Initial load
    useEffect(() => {
        if (userRole === "admin") fetchBuyers();
        fetchChat();

        const interval = setInterval(fetchChat, 5000); // refresh every 10s
        return () => clearInterval(interval);
    }, []);

    // Fetch chat again when selected buyer changes
    useEffect(() => {
        if (userRole === "admin" && selectedBuyerId) {
            fetchChatForAdminAndBuyer(selectedBuyerId);
        }
    }, [selectedBuyerId]);

    // Fetch buyers for admin dropdown
    const fetchBuyers = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/buyer/all-buyers-custom");
            setBuyers(res.data);
        } catch (err) {
            console.error("Failed to fetch buyers:", err);
        }
    };

    // General chat loader
    const fetchChat = async () => {
        if (userRole === "admin") {
            fetchChatForAdminAndBuyer(selectedBuyerId);
            return;
        }

        try {
            const res = await axios.get("http://localhost:5000/api/home/get-chat-messages", {
                params: {
                    SenderRole: userRole,
                    SenderId: userId,
                },
            });



            setChatLog(res.data);
            const count = res.data.filter(
                (msg) => msg.SenderRole !== userRole && !msg.IsRead
            ).length;
            setUnreadCount(count);
        } catch (err) {
            console.error("Failed to fetch chat:", err);
        }
    };

    const fetchChatForAdminAndBuyer = async (buyerId) => {
        try {
            const res = await axios.get("http://localhost:5000/api/home/get-chat-messages", {
                params: {
                    SenderId: userRole === "admin" ? selectedBuyerId : null,
                    LoggedInUserRole: userRole,
                    ReceiverId: userId,
                },
            });

            setChatLog(res.data);
            const count = res.data.filter(
                (msg) => msg.SenderRole !== "admin" && !msg.IsRead
            ).length;
            setUnreadCount(count);
        } catch (err) {
            console.error("Failed to fetch buyer chat:", err);
        }
    };

    // Send message
    const sendMessage = async () => {
        if (!message.trim()) return;

        try {
            const payload = {
                SenderId: userId,
                SenderRole: userRole,
                ReceiverId: userRole === "admin" ? selectedBuyerId : null,
                ReceiverRole: userRole === "admin" ? "buyer" : "admin",
                Message: message,
            };

            await axios.post("http://localhost:5000/api/home/send-chat-message", payload);
            setMessage("");
            fetchChat();
        } catch (err) {
            console.error("Failed to send message:", err);
        }
    };

    // Toggle chat and mark messages as read
    const toggleChat = async () => {
        setIsOpen((prev) => !prev);

        if (!isOpen) {
            try {
                await axios.post("http://localhost:5000/api/chat/mark-read", {
                    ReceiverRole: userRole,
                    SenderId: userId,
                    ReceiverId: userRole === "admin" ? selectedBuyerId : null,
                });
                setUnreadCount(0);
                fetchChat();
            } catch (err) {
                console.error("Failed to mark messages as read:", err);
            }
        }
    };

    return (
        <div className="chat-popup-container">
            <button className="chat-toggle-btn" onClick={toggleChat}>
                💬 Chat
                {unreadCount > 0 && <span className="unread-badge">{unreadCount}</span>}
            </button>

            {isOpen && (
                <div className="chat-window">
                    <div className="chat-header">Support Chat</div>

                    {userRole === "admin" && (
                        <div className="buyer-select">
                            <label>Select Buyer:</label>
                            <select
                                value={selectedBuyerId}
                                onChange={(e) => setSelectedBuyerId(e.target.value)}
                            >
                                <option value="">-- Select Buyer --</option>
                                {buyers.map((buyer) => (
                                    <option key={buyer.Id} value={buyer.Id}>
                                        {buyer.FullName} ({buyer.Email})
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="chat-messages">
                        {chatLog.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`chat-message ${msg.SenderRole === "admin" ? "admin" : "user"
                                    }`}
                            >
                                <strong>
                                    {msg.FullName} ({msg.SenderRole}):
                                </strong>{" "}
                                {msg.Message}
                            </div>
                        ))}
                    </div>

                    <div className="chat-input">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                        <button onClick={sendMessage}>Send</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChatPopup;
