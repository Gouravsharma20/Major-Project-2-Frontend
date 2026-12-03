// Get agent by id
import { useNavigate, useParams,Link } from "react-router-dom"


import { useContext, useEffect, useState } from "react"
import LeadContext from "../Context/LeadContext"

import { toast } from "react-toastify"

import BackLink from "../Components/BackLink"

import "./GetAgentByIdStyle.css"



export default function  GetAgentById() {
    const { agentId } = useParams()
    const { salesAgent, updateLeadInList } = useContext(LeadContext)
    const navigate = useNavigate()
    const [agentLeads, setAgentLeads] = useState([])
    const [agentLeadsLoading, setAgentLeadsLoading] = useState(true)
    const [error, setError] = useState(false)

    const [closingId, setClosingId] = useState(null) // which lead is being closed (for the loading state)


    async function handleCloseLead(leadId) {
        setClosingId(leadId)
        try {
            const res = await fetch (`https://major-project-2-backend-ecru.vercel.app/leads/id/${leadId}`,
            {
                method: "PUT" ,
                headers: { "Content-Type" : "application/json" },
                body: JSON.stringify({status:"Closed"})
            }
        )
            if (!res.ok) throw new Error("Failed to close lead")

            const data = await res.json()

            const updated = data.updatedLead ?? {_id:leadId,status:"Closed"}

            setAgentLeads(prev=>prev.map(l=>l._id === leadId ? {...l,...updated,status:"Closed"} : l))

            updatedLeadInList({_id:leadId, status: "Closed"})
            
            toast.success("lead closed successfully")
        }catch(err) {

            console.log("error closing lead",err)
            toast.error("Failed to close lead")

        } finally {

        setClosingId(null)
         }
        
    }



     const agent = salesAgent?.find((a) => a._id === agentId)

     useEffect(() => {
        async function fetchAgentLeads() {
            setAgentLeadsLoading(true)
            setError(false)
            try {
                const res = await fetch (
                    `https://major-project-2-backend-ecru.vercel.app/leads/agent/${agentId}`
                )
                if (res.ok) {
                    const json = await res.json()
                    setAgentLeads(json.data || [])
                } else {
                    setAgentLeads([])
                }
            } catch (err) {
                console.log("error fetching agent leads", err)
                setError(true)
                setAgentLeads([])
            } finally {
                setAgentLeadsLoading(false)
            }
        }
        fetchAgentLeads()
    }, [agentId])

    
    

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-3 left-sidebar">
                    <div className="sidebarInner">
                        <BackLink />
                    </div>
                </div>

                <div className="col-9">
                    <h2 className="pageHeading">Leads of {agent ? agent.name : "agent"}</h2>

                    {agentLeadsLoading &&
                    <div className="loadingStyle">
                        <div className="loadingSpinner"></div>
                        <p className="loadingText">Loading leads...</p>
                    </div>
                    }
                    

                    {error && 
        <div className="errorStyle">
            <div className="errorIcon">!</div>
            <h2 className="errorTitle">Failed to load leads.</h2>
            <p className="errorText">Something went wrong while loading leads.</p>
            <button onClick={()=>{navigate("/")}} className="errorButton">
                Try again
            </button>
        </div>
    }
                    {!agentLeadsLoading && !error && agentLeads.length === 0 && (
                        <div className="errorStyle">
                            <h2 className="errorTitle">No lead is assigned to this agent yet .</h2>
                        </div>
                        
                    )}
                    {agentLeads.map((lead) => (
                        <div key={lead._id} className="border rounded p-2 mb-2">
                            <h5>{lead.name}</h5>
                            <div>
                                
                            </div>
                            <p className="mb-1">
                                Status: {lead.status} | Priority: {lead.priority} | Source: {lead.source}
                            </p>
                            


                            <div style={{display:"flex",flexDirection:"row",gap:"8px"}}>

                                <Link className="btn btn-sm btn-primary" to={`/leadById/${lead._id}`}>
                                View lead
                            </Link>


                                {lead.status !== "Closed" ? (
            <button
                className="btn btn-sm btn-outline-danger"
                disabled={closingId === lead._id}
                onClick={() => handleCloseLead(lead._id)}
            >
                {closingId === lead._id ? "Closing..." : "Close lead"}
            </button>
        ) : (
            <span className="closedBadge">Closed</span>
        )}
                                
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}