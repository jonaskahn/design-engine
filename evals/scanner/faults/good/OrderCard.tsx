// a part of a page starts at its own level; the branches of a condition never meet
export const OrderCard = ({ late, ...rest }) => (
  <article className={late ? 'bg-red-600 text-white' : 'text-gray-500'}>
    <h4>Order</h4>
    <img {...rest} />
    <button className="border border-transparent outline-none hover:border-2 focus-visible:ring-2">Open</button>
    <p className="bg-blue-50 text-gray-700">Paid</p>
    <th className="px-4" {...rest}>Total</th>
    <button onClick={() => dialog.confirm('Delete order 1042?')}>Delete</button>
  </article>
);
