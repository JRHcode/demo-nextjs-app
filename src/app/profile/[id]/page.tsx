export default function UserProfile({params}: any) {

    
    return (
            <div className="flex flex-col items-center justify-center min-h-screen py-2">
                <h1>Profile</h1>
                <hr />
                <p className="text-4xl">Profile Page 
                    <span className="p-2 ml-2 rounded bg-purple-500 
                    text-black">{params.id}</span>
                    </p>
                <hr />
                <button
                onClick={logout}
                className="bg-blue-500 mt-4 hover:bg-blue-700 text-white font-bold py-2
                px-4 rounded"
                >Logout</button>

            </div>
    )
}