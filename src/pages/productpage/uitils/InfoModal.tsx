import React from "react";
interface InfoModalProps {
  onClose: () => void;
}
const InfoModal: React.FC<InfoModalProps> = ({ onClose }) => {
  return (
    <div className="infomodal-container">
      <div className="infomodal">
        <div className="infomodal-head"> 
          <button className="closeInfoModal" type="button" onClick={onClose}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_596_24090)">
                <path
                  d="M18 6L6 18"
                  stroke="black"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M6 6L18 18"
                  stroke="black"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_596_24090">
                  <rect width="24" height="24" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </button>
          <a href="" className="download-file" download={true}>
            Yüklə
          </a>
        </div>
        <div className="infomodal-main">
          {/* <img src="https://images.pexels.com/photos/34607826/pexels-photo-34607826.jpeg?_gl=1*11py8zy*_ga*MTQ4MDk4NzMyLjE3NjI4NDM2NDA.*_ga_8JE65Q40S6*czE3NjI4NDM2NDAkbzEkZzEkdDE3NjI4NDM2NDkkajUxJGwwJGgw" alt="" /> */}
          <iframe src="https://www.eks-intec.com/wp-content/uploads/2025/01/Sample-pdf.pdf"></iframe>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
