export const LoadingSpinner = () => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div className="animate-spin" style={{
                width: '2rem',
                height: '2rem',
                border: '3px solid rgba(0,0,0,0.1)',
                borderTopColor: 'var(--primary-color)',
                borderRadius: '50%'
            }}></div>
        </div>
    );
};
