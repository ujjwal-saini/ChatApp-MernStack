import axios from 'axios';
import React from 'react'
import { useContext } from 'react';
import { useEffect } from 'react';
import { useState } from 'react'
import { use } from 'react'
import { useParams } from 'react-router-dom';
import { ChatContext } from '../globalChanges/contextApi/context';
import ChatContainer from './chatContainer';

function Main() {
    const [selectedChat, setselectedChat] = useState([]);
    const { id } = useParams();
    const { API } = useContext(ChatContext);

    useEffect(() => {
        if (!id) return;
        axios.get(`${API}/selectedUser/${id}`)
            .then((res) => {
                setSelectedChat(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [id]);

    return (
        <div className='h-100'>
            {!selectedChat ? (
                <div className='h-100 d-flex justify-content-center align-items-center w-100'>
                    No Converstaion Selected
                </div>
            ) :
                (
                    <div>
                        <ChatContainer selectedChat={selectedChat} />
                    </div>
                )
            }
        </div>
    )
}

export default Main