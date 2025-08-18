export const sendMessage = (event, payload = null) => {
    return new Promise(resolve => {
        const id = Date.now();
        const config = {
            id,
            event,
            payload
        };

        const handleEvent = ({ data }) => {
            if (data.id === id) {
                resolve(data.payload);
                window.removeEventListener('message', handleEvent);
            }
        };
        window.addEventListener('message', handleEvent);
        window.parent.postMessage(config, '*') 
    });
}