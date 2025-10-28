export default async function handler(req, res) {

    try {
        const response = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({

                username: req.body.username,
                password: req.body.password,
                expiresInMins: 30,
            }),
            credentials: "include"
        });
        const data = await response.json();

        console.log("Eksterni API status:", response.status);
        console.log("Eksterni API data:", data);

        if(!response.ok) {
            return res.status(401).json({message:"Pogresan username ili password", error:data});
        }

        res.status(200).json({message: 'success', token: data.token});

    } catch (error) {
        res.status(500).json({message: "Internal server error"});
    }
}