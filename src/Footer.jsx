function Footer(){

    const styles = {
        marginTop : '5px',
        backgroundColor : '#d1d0d0',
        padding : '10px 20px',
        boxSizing : 'border-box',
        font : '14px ariel'
    }
    return(
        <>
            <footer className=" d-flex justify-content-between align-items-center bottom-0 start-0 w-100 border-box" style={styles}>
                <p>This is the React Project with Vite</p>
                <p>@copy rights reserved</p>
                <p>03-12-2026</p>
            </footer>
        </>
    );
}

export default Footer