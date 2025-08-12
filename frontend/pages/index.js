
import axios from 'axios';
import { useRef, useState } from 'react';

export default function Home() {
  const fileRef = useRef();
  const [jobInfo, setJobInfo] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleFile = async (file) => {
    if (!file) return;
    setProgress(0);
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await axios.post((process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000') + '/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => setProgress(Math.round((e.loaded / e.total) * 100))
      });
      setJobInfo(res.data);
    } catch (err) {
      alert('Upload failed');
    }
  };

  const onBrowse = (e) => { handleFile(e.target.files[0]); };
  const onDrop = (e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); };

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: 24, background: '#f3f4f6', minHeight: '100vh' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', background: '#fff', padding: 20, borderRadius: 8 }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>FileMorph</h1>
          <div style={{ color: '#6b7280' }}>Transform Your Files. Anywhere.</div>
        </header>
        <main style={{ marginTop: 20 }}>
          <div onDrop={onDrop} onDragOver={(e)=>e.preventDefault()} style={{ border: '2px dashed #d1d5db', padding: 40, textAlign: 'center', borderRadius: 8, cursor: 'pointer' }} onClick={()=>fileRef.current.click()}>
            <input ref={fileRef} type="file" style={{ display: 'none' }} onChange={onBrowse} />
            <div>Drag & drop a file here, or click to browse</div>
            {progress>0 && <div style={{ marginTop: 12 }}>Uploading: {progress}%</div>}
          </div>

          {jobInfo && (
            <div style={{ marginTop: 20 }}>
              <div>Job Created: {jobInfo.jobId}</div>
              <div>Converted File: <a href={(process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000') + jobInfo.downloadUrl} target="_blank" rel="noreferrer">{jobInfo.convertedName}</a></div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
