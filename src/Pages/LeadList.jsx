import { useContext } from "react";

import LeadContext from "../Context/LeadContext";

import "./LeadList.css"

export default function LeadList({status}) {

    const {lead,leadLoading} = useContext(LeadContext)

    if (leadLoading) return <h2>loading leads ...</h2>

    const filteredLead = lead.filter((l)=>l.status === status)

    if (filteredLead.length === 0) return <h2>`No  leads found`</h2>

    return (
        filteredLead.map((lead)=>(
        <div className="lead-card" key={lead._id}>
        <h4><strong>Name :</strong> {lead.name}</h4>
        <h4><strong>Source :</strong> {lead.source}</h4>
        <h4><strong>Status :</strong> {lead.status}</h4>
        <h4><strong>Priority :</strong> {lead.priority}</h4>
        <hr/>
        </div>
        ))
    )
}