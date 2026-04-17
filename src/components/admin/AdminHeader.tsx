interface AdminHeaderProps {
  title: string;
  subtitle: string;
}

function AdminHeader({ title, subtitle }: AdminHeaderProps) {
  return (
    <header className="admin-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}

export default AdminHeader;