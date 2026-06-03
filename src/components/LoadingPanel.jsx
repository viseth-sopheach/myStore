export default function LoadingPanel({ message = 'Loading...' }) {
  return <div className="panel p-10 text-center text-[#5b7088]">{message}</div>;
}
