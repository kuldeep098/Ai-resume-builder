import React from 'react'
import ClassicTemplate from './templates/ClassicTemplate'
import ModernTemplate from './templates/ModernTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import MinimalImageTemplate from './templates/MinimalImageTemplate'

const ResumePreview = ({data, template, accentColor,classes = "" }) => {

      const renderTempalte =()=>{
        switch(template) {
            case "modern":
                return <ModernTemplate data={data}  accentColor={accentColor}/>;
                case "minimal":
                    return <MinimalTemplate data={data} accentColor={accentColor}/>;
                case "minimal-image":
                    return <MinimalImageTemplate data={data} accentColor={accentColor}/>;
                default:
                    return <ClassicTemplate data={data} accentColor={accentColor}/>;
        }
      }


  return (
    <div className='w-full bg-gray-100'>
        <div id="resume-preview" className={"border border-gray-200 print:shadow-none print:border-none " + classes}>
        {renderTempalte()}  
        </div>

        <style >
            {`
            @page {
            size:letter;
            margin : 0;
            }
            @media print {
               html, body {
                width: 8.5in;
                heigth:11in
                overdlow:hidden;}
                body *{
                vidibility:hidden;
                }
                #resume-preview, #resume-preview * {
                visibility: visible;
                }
                #resume-preview {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%
                heigth:auto;
                margin: 0;
                padding: 0;
                box-shadow: none ! important;
                border: none !important;
                }
              }  
               `}
        </style>
    </div>
  )
}

export default ResumePreview
