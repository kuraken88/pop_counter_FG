import React from 'react';
import { MessageCircle, QrCode } from 'lucide-react';
import { LinkItem } from '../types';

const LINE_LINKS: LinkItem[] = [
  { id: '1', label: 'ファミリーガーデン ペリカン薬局 野芥店', url: 'https://line.me/R/ti/p/@658bzmib' },
  { id: '2', label: 'ファミリーガーデン ペリカン薬局 野方店', url: 'https://line.me/R/ti/p/@874nymxm' },
  { id: '3', label: 'ペリカン薬局 大濠店', url: 'https://line.me/R/ti/p/@153ejxja' },
  { id: '4', label: 'ファミリーガーデン ペリカン薬局 大野城店', url: 'https://line.me/R/ti/p/@491urmsz' },
  { id: '5', label: 'ペリカン薬局 須恵店', url: 'https://line.me/R/ti/p/@879giprn' },
  { id: '6', label: 'ペリカン薬局 乙金店', url: 'https://line.me/R/ti/p/@439vfdqt' },
];

const LinePanel: React.FC = () => {
  return (
    <div className="flex-1 bg-gray-50 h-1/2 md:h-full w-full md:w-1/2 flex flex-col justify-center items-center p-6 md:p-12 overflow-y-auto">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 pt-8 md:pt-0">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-line/10 text-line mb-4">
            <MessageCircle className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">LINEでお問い合わせ</h2>
          <p className="text-sm text-gray-500 mt-2">店舗を選択して友だち追加</p>
        </div>

        <div className="space-y-3 pb-8 md:pb-0">
          {LINE_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={link.url === '#' ? '_self' : '_blank'}
              rel="noopener noreferrer"
              onClick={(e) => link.url === '#' && e.preventDefault()}
              className={`flex items-center p-4 bg-white border border-gray-200 rounded-xl transition-all duration-200 group ${
                link.url !== '#' 
                  ? 'hover:border-line hover:shadow-md cursor-pointer' 
                  : 'cursor-default opacity-80'
              }`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                 link.url !== '#' ? 'bg-gray-100 text-gray-500 group-hover:bg-line group-hover:text-white' : 'bg-gray-50 text-gray-300'
              }`}>
                <QrCode className="w-5 h-5" />
              </div>
              <div className="ml-4 flex-1">
                <h3 className={`font-semibold text-sm md:text-base transition-colors ${
                  link.url !== '#' ? 'text-gray-900 group-hover:text-line' : 'text-gray-400'
                }`}>
                  {link.label}
                </h3>
              </div>
              <div className={`transition-colors ${
                link.url !== '#' ? 'text-gray-300 group-hover:text-line' : 'text-gray-200'
              }`}>
                <MessageCircle className="w-5 h-5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LinePanel;