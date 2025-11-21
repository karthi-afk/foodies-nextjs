"use client";

export default function Error({error}){
    return (
        <main className="error">
            <h1>An error occurred!</h1>
            <p>Failded to fetch meals data  please try again</p>
        </main>
    );
}