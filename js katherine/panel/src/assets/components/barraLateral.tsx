function BarraLateral({ children }  : { children: React.ReactNode }) {
    

    return (
    <div className="bg-(--nav-bg) flex h-screen w-80 flex-col justify-center gap-2 p-8">
        {children}
    </div>
    )
}

export default BarraLateral;