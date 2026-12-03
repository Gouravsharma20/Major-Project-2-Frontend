import { useContext } from "react"
import { Link } from "react-router-dom"
import LeadContext from "../Context/LeadContext"
import BackLink from "../Components/BackLink"

export default function LeadClosedBySalesAgent() {
    const { lead = [], salesAgent = [] } = useContext(LeadContext)

    const leadsInPipeline = lead.filter((l) => l.status === "Closed")

    function leadAgentName(agent) {
        const id = agent?._id ?? agent
        const found = salesAgent.find((a) => String(a._id) === String(id))
        return found ? found.name : "unknown agent"
    }

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-3 left-sidebar">
                    <div className="sidebarInner">
                        <BackLink />
                    </div>
                </div>

                <div className="col-9">
                    <h2 className="pageHeading">Leads closed by sales agent <span>({leadsInPipeline.length})</span></h2>

                    {leadsInPipeline.length === 0 && <p>No closed leads found.</p>}

                    {leadsInPipeline.map((l) => (
                        <div className="lead-card" key={l._id}>
                            <h4><strong>Name : </strong>{l.name}</h4>
                            <h4><strong>Source : </strong>{l.source}</h4>
                            <h4><strong>Status : </strong>{l.status}</h4>
                            <h4><strong>Priority : </strong>{l.priority}</h4>
                            <h4><strong>Agent Name : </strong>{leadAgentName(l.salesAgent)}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}