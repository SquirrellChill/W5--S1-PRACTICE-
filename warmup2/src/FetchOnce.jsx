import {useEffect, useState} from 'react';
import axios from 'axios';

function FetchOnce() {
    const [data, setData] = useState(null);

    useEffect(() => {
        axios.get('https://localhost:5000/articles')
        .then(res => setData(res.data))
        .catch(err => console.error(err));
    }, []);

    return <pre>{JSON.stringify(data, null, 2)}</pre>
}

export default FetchOnce;