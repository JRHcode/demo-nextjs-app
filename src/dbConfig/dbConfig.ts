import mongoose from 'mongoose';

export async function connect() {
    try {
        const mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            throw new Error('MONGODB_URI environment variable is not defined');
        }
        mongoose.connect(mongoUri);
        const connection = mongoose.connection;

        connection.on('connected', () => {
            console.log('MongoDB connected successfully');
        })
        connection.on('error', (err) => {
            console.log('MongoDB connection error. Please make sure MongoDB is running. ' +err);
                process.exit();
        })


    } catch (error) {
        console.log('Oh no, something went wrong!');
        console.log(error);
    }
}


// import mongoose from 'mongoose';

// export async function connect() {
//     try {
//         mongoose.connect(process.env.MONGODB_URI!);
//         const connection = mongoose.connection;

//         connection.on('connected', () => {
//             console.log('MongoDB connected successfully');
//         })
//         connection.on('error', (err) => {
//             console.log('MongoDB connection error. Please make sure MongoDB is running. ' +err);
//                 process.exit();
//         })


//     } catch (error) {
//         console.log('Oh no, something went wrong!');
//         console.log(error);
//     }
// }

