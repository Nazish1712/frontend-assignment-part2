import { Link, useParams } from "react-router-dom";
import data from "../../data/workspace.json";

export function ClientOverview() {
  const { clientId } = useParams();
  const client = data.clients.find((item) => item.id === clientId);

  if (!client) {
    return <p className="font-serif text-[16px] text-ink-soft italic">No client found</p>;
  }

  return (
    <div>
      <Link className="text-[13px] text-ink-soft" to="/clients">
        Clients
      </Link>
      <h1 className="mt-3 font-serif text-[36px] leading-none font-normal md:text-[44px]">{client.name}</h1>
      <p className="mt-2 text-ink-soft">
        {client.contact} · {client.position}
      </p>
    </div>
  );
}
