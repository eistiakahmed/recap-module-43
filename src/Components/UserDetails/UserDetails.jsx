import React from 'react';
import { useLoaderData } from 'react-router';


export default function UserDetails() {
const user = useLoaderData();


if (!user) return null;


const { name, username, email, phone, website, address, company } = user;


return (
<div style={{ border: "2px solid blue", borderRadius: "8px", padding: "16px", maxWidth: "500px", margin: "20px auto" }}>
<h2>{name} (@{username})</h2>
<p><strong>Email:</strong> {email}</p>
<p><strong>Phone:</strong> {phone}</p>
<p><strong>Website:</strong> {website}</p>
{address && (
<div>
<h3>Address</h3>
<p>{address.street}, {address.suite}</p>
<p>{address.city} - {address.zipcode}</p>
</div>
)}
{company && (
<div>
<h3>Company</h3>
<p><strong>Name:</strong> {company.name}</p>
<p><strong>Catch Phrase:</strong> {company.catchPhrase}</p>
<p><strong>BS:</strong> {company.bs}</p>
</div>
)}
</div>
);
}