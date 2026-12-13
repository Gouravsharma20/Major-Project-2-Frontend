import { useState } from "react"
import { toast } from "react-toastify"

import { useContext } from "react"

import { Link } from "react-router-dom"

import LeadContext from "../../Context/LeadContext"

import BackLink from "../../Components/BackLink"


export default function SideBarSettings() {
    const { lead,salesAgent,removeLeadFromList,removeAgentFromList } = useContext(LeadContext)

    const [deletingId,setDeletingId] = useState(null)

    const [deleteAgentId,setDeleteAgentId] = useState(null)

    if (lead.length === 0) {
        return <h2>No leads found ...</h2>
    }

   

    async function deleteLead(leadId) {
        if (!window.confirm("Delete this lead? This cannot be undone.")) return

        setDeletingId(leadId)

        try {
            const response = await fetch(`https://major-project-2-backend-ecru.vercel.app/leads/deleteLead/${leadId}`, { method : "DELETE" })
            if (!response.ok) {
                throw new Error("Failed to delete lead")
            }
            removeLeadFromList(leadId)
            toast.success("Lead deleted successfully")
        } catch(err) {
            console.log("error deleteing lead",err)
            toast.error("an error occured while delteing lead")
        } finally {
            setDeletingId(null)
        }
    }

    async function deleteSalesAgent(agentId) {
        if (!window.confirm("Delete this sales agent? This cannot be undone.")) return

        setDeleteAgentId(agentId)

        try {
            const res = await fetch(`https://major-project-2-backend-ecru.vercel.app/agent/deleteAgent/${agentId}`,{method:"DELETE"})

            if (!res.ok) {
                throw new Error("failed to delete agent")
            }

            removeAgentFromList(agentId)
            toast.success("Agent deleted successfully ")

        } catch(err) {
            toast.error("an error occured while deleting agent")
        } finally {
            setDeleteAgentId(null)
        }
    }

    const onlyThreeLead = lead.slice(0,3)
    

    return (
        <div className="row container-fluid">
            <div className="col-3 left-sidebar">
                <div className="sidebarInner">
                    <BackLink />
                </div>
            </div>

            <div className="col main-home">
                <h2 className="pageHeading">Settings</h2>
                <p className="text-muted mb-4">
                    Manage all leads
                </p>

                <div style={{ maxWidth: 640 }}>
                     <div className="table-responsive">
                        <table className="table table-hover table-bordered align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th>S.No.</th>
                                    <th>Name</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {onlyThreeLead.map((item, index) => (
                                    <tr key={item._id}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>
                                            <span
                                                className={`badge ${
                                                    item.status === "Closed"
                                                        ? "bg-success"
                                                        : item.status === "Contacted"
                                                        ? "bg-primary"
                                                        : "bg-warning text-dark"
                                                }`}
                                            >
                                                {item.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button
    onClick={() => deleteLead(item._id)}
    disabled={deletingId === item._id}
    className="btn btn-sm btn-outline-danger"
>
    {deletingId === item._id ? "Deleting..." : "Delete lead"}
</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div>
                    <h2 className="pageHeading">list of all sales agent</h2>
                    <table className="table table-hover table-bordered align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th>S.No.</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {salesAgent.map((item, index) => (
                                    <tr key={item._id}>
                                        <td>{index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>
                                            <button
    onClick={() => deleteSalesAgent(item._id)}
    disabled={deleteAgentId === item._id}
    className="btn btn-sm btn-outline-danger"
>
    {deleteAgentId === item._id ? "Deleting..." : "Delete sales agent"}
</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                </div>
                </div>
                
            </div>
        </div>
    )
}