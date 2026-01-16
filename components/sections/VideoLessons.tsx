
import React from 'react';
import { VideoLesson } from '../../types';

interface Props {
  data: VideoLesson[];
}

const VideoLessons: React.FC<Props> = ({ data }) => {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      {data.map((video) => (
        <div key={video.id} className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <div className="aspect-video bg-black relative">
             <div className="absolute inset-0" dangerouslySetInnerHTML={{ __html: video.embedCode.replace(/width="\d+"/, 'width="100%"').replace(/height="\d+"/, 'height="100%"') }} />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-2">{video.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{video.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoLessons;
