import { CheckCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
export default function OrderSuccess() {
  const { id } = useParams();
  return <section className="section"><div className="container-page max-w-2xl text-center"><CheckCircle className="mx-auto text-green-600" size={72} /><h1 className="font-display mt-5 text-4xl font-bold">Order Successful</h1><p className="mt-3 text-[#6b5647]">Your demo payment was approved and your order was created. Reference: {id}</p><Link className="btn-primary mt-7" to="/shop">Keep Shopping</Link></div></section>;
}
