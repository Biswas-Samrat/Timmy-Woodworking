import PageHeader from '../../components/PageHeader.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
export default function Profile() {
  const { admin } = useAuth();
  return <><PageHeader title="Profile" /><div className="card p-6"><h2 className="font-bold">{admin?.name}</h2><p className="text-[#6b5647]">{admin?.email}</p></div></>;
}
