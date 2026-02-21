import 'dotenv/config';
import app from './src/app.js';

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('hello there')
})


app.listen(PORT, () => {
    console.log(`server is listening on http://localhost:${PORT}`)
})