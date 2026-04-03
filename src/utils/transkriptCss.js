const transkriptCSS = `
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    
    body {
        margin: 0;
        padding: 0;
        background-color: #313338;
        color: #dbdee1;
        font-family: 'Inter', sans-serif;
        font-size: 16px;
    }

    .transkript-container {
        max-width: 1000px;
        margin: 0 auto;
        padding: 2rem 1rem;
    }

    .header {
        background-color: #2b2d31;
        padding: 2rem;
        border-radius: 8px;
        margin-bottom: 2rem;
        border-bottom: 1px solid #1e1f22;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .header h1 {
        margin: 0 0 10px 0;
        font-size: 2rem;
        color: #f2f3f5;
        font-weight: 700;
    }

    .header-info {
        color: #b5bac1;
        font-size: 0.95rem;
    }

    .message {
        display: flex;
        padding: 0.5rem 1rem;
        margin: 0.2rem 0;
        border-radius: 4px;
    }

    .message:hover {
        background-color: #2e3035;
    }

    .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        margin-right: 1rem;
        flex-shrink: 0;
        background-color: #1e1f22;
        overflow: hidden;
    }

    .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .message-content {
        flex: 1;
        min-width: 0; /* İçerik taşmasını önler */
    }

    .message-header {
        display: flex;
        align-items: baseline;
        margin-bottom: 0.25rem;
    }

    .username {
        font-weight: 500;
        color: #f2f3f5;
        margin-right: 0.5rem;
        font-size: 1rem;
    }

    .timestamp {
        font-size: 0.75rem;
        color: #949ba4;
    }

    .text {
        color: #dbdee1;
        line-height: 1.375rem;
        white-space: pre-wrap; /* Satır sonlarını korur */
        word-wrap: break-word; /* Uzun kelimeleri kırar */
    }
</style>
`;

module.exports = transkriptCSS;
