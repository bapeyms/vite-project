import {useParams} from "react-router-dom";
export default function Selection() {
    const {slug} = useParams();
    return <>
    {slug}
    </>;
}

// useParams() - це хук, що дає доступ до параметрів маршруту (змінних частин URL)
// У цьому випадку ми отримуємо значення параметра slug з URL і відображаємо його на сторінці.