import html2pdf from "html2pdf.js";
import { useState, useRef } from "react";
import ReactCrop, { centerCrop, makeAspectCrop } from "react-image-crop";
import 'react-image-crop/dist/ReactCrop.css'
import Template1 from "./cvTemplates/Template1";
import Template2 from "./cvTemplates/Template2";
import Template3 from "./cvTemplates/Template3";
import Template4 from "./cvTemplates/Template4";
import Template5 from "./cvTemplates/Template5";
import Template6 from "./cvTemplates/Template6";
import Template7 from "./cvTemplates/Template7";
import Template8 from "./cvTemplates/Template8";
import Template9 from "./cvTemplates/Template9";
import thumbnail1 from "./TemplateThumbnails/thumbnail1.jpg";
import thumbnail2 from "./TemplateThumbnails/thumbnail2.jpg";
import thumbnail3 from "./TemplateThumbnails/thumbnail3.jpg";
import thumbnail4 from "./TemplateThumbnails/thumbnail4.jpg";
import thumbnail5 from "./TemplateThumbnails/thumbnail5.jpg";
import thumbnail6 from "./TemplateThumbnails/thumbnail6.jpg";
import thumbnail7 from "./TemplateThumbnails/thumbnail7.jpg";
import thumbnail8 from "./TemplateThumbnails/thumbnail8.jpg";
import thumbnail9 from "./TemplateThumbnails/thumbnail9.jpg";
import About from "./About";

const translation = {
    ru: {
    title: 'Заполните данные',
    photo: 'Фотография',
    fullName: 'ФИО',
    address: 'Адрес',
    email: 'Email',
    phone: 'Телефон',
    position: 'Должность',
    projectLink: 'Ссылки на соцсети',
    summary: 'О себе',
    skills: 'Навыки',
    expirience: 'Опыт работы',
    education: 'Образование',
    chooseTemplate: 'Выберите шаблон',
    btnDownload: 'Скачать PDF',
    previewTitle: 'Предпросмотр документа',
    abort: 'Отмена',
    apply: 'Применить',
    photoEditing: 'Настройка фото',
    language: 'Выберите язык документа'
    } ,
    en: {
  title: 'Fill in Your details',
    photo: 'Photo',
    fullName: 'Full Name',
    address: 'Address',
    email: 'Email',
    phone: 'Phone Number',
    position: 'Job Title',
     projectLink: 'Social media',
    summary: 'Summary :',
    skills: 'Skills :',
    expirience: 'Work Expirience :',
    education: 'Education :',
    chooseTemplate: 'Choose Template',
    btnDownload: 'Download PDF',
    previewTitle: 'Document Preview',
    abort: 'Abort',
    apply: 'Apply',
    photoEditing: 'Edit Photo',
    language: 'Choose language of document'

    }
};



function centerAspectCrop(mediaWidth, mediaHeight, aspect){
    return centerCrop(
        makeAspectCrop({unit: '%', width: 90}, aspect, mediaWidth, mediaHeight),
        mediaWidth,
        mediaHeight
    );
}

export default function DocumentGenerator(){
    const [formData, setFormData] = useState({
        fullName: '',
        address: '',
        email: '',
        phone: '',
        position: '',
        summary: '',
        skills: '',
        expirience: '',
        education: '',
        projectLink: '',
        avatar: ''      
    });
    
    const [lang, setLang] = useState('en');
    const [selectedTemplate, setSelectedTemplate] = useState('template1');
    const[srcImg, setSrcImg] = useState(null);
    const[crop, setCrop] = useState();
    const[completedCrop, setCompletedCrop] = useState(null);
    const[isOpenModal, setIsOpenModal] = useState(false);

    const imgRef = useRef(null);
    const printAreaRef = useRef(null);
    const t = translation[lang];

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({ ...prev, [name]: value}));
    };
    const handleFileChange = (e) => {
        const file =e.target.files && e.target.files[0];
        if(file){
            const reader = new FileReader();
            reader.onloadend = () => {
                setSrcImg(reader.result);
                setIsOpenModal(true);
            };
            reader.readAsDataURL(file);
        }
    };
    const onImageLoad = (e) => {
        const {width, height} = e.currentTarget;
        setCrop(centerAspectCrop(width, height, 4 / 5));
    };

    const getCroppedImg = () => {
        if (!completedCrop || !imgRef.current) return;

        const image = imgRef.current;
        const canvas = document.createElement('canvas');
        const scaleX = image.naturalWidth / image.width;
        const scaleY = image.naturalHeight / image.height;

        canvas.width = completedCrop.width;
        canvas.height = completedCrop.height;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(
            image,
            completedCrop.x * scaleX,
            completedCrop.y * scaleY,
            completedCrop.width * scaleX,
            completedCrop.height * scaleY,
            0,
            0,
            completedCrop.width,
            completedCrop.height 
        );

        const base64Image = canvas.toDataURL('image/jprg');
        setFormData((prev) => ({...prev, avatar: base64Image }));
        setIsOpenModal(false);
        setSrcImg(null);
    }
    const handleDovnloadPDF = () => {
        const element = printAreaRef.current;
        const opt = {
            margin: 0,
            filename: `${formData.fullName || 'CV'}.pdf`,
            image: { type: 'jpeg', quality: 0.98},
            html2canvas: { scale: 2, useCORS: true, logging: false, windowWidth: 800},
            jsPDF: {unit: 'mm', format: 'a4', orientation: 'portrait'}
        };
        html2pdf().set(opt).from(element).save();
    };

  
  
  
    const RenderActiveTemplate = () =>{
        switch(selectedTemplate) {
            case 'template1' : return <Template1 data={formData} lang={lang}/>;
            case 'template2' : return <Template2 data={formData} lang={lang}/>;
            case 'template3' : return <Template3 data={formData} lang={lang}/>;
            case 'template4' : return <Template4 data={formData} lang={lang}/>;
            case 'template5' : return <Template5 data={formData} lang={lang}/>;
            case 'template6' : return <Template6 data={formData} lang={lang}/>;
            case 'template7' : return <Template7 data={formData} lang={lang}/>;
            case 'template8' : return <Template8 data={formData} lang={lang}/>;
            case 'template9' : return <Template9 data={formData} lang={lang}/>;

            default : return <Template1 />;

        }          
    }
    return (
        <div style={{padding: '20px', fontFamily: 'Arial'}}>
            <div style={{display: 'flex', justifyContent: 'flex-end', marginBottom: '20px', alignItems: 'center', gap:'10px'}}>
                <About lang={lang}/>
                <label style={{fontSize: '14px', fontWeight: 'bold'}}>{t.language}</label>
                <select value={lang} onChange={(e) => setLang(e.target.value)}
                    style={{padding: '6px 12px', fontSize: '20px', borderRadius: '4px', border: '1px solid #ccc', cursor: 'pointer'}}>
                     <option value="en" >English</option>   
                     <option value="ru">Русский</option>
                    </select>
            </div>
        <div style={{display: 'flex', gap: '40px', padding: '20px', fontFamily: 'Arial'}}>
            <div style={{flex: 1, maxWidth: '500px'}}>
                <h2>{t.title}</h2>
                <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '12px'}}>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '4px'}}>
                        <label style={{fontSize: '14px', fontWeight: 'bold'}}>{t.photo}:</label>
                        <input type="file" accept="image/*" onChange={handleFileChange} />
                    </div>
                    <input type="text" name="fullName" placeholder={t.fullName} value={formData.fullName} onChange={handleChange} />
                    <input type="text" name="address" placeholder={t.address} value={formData.address} onChange={handleChange} />
                    <input type="email" name="email" placeholder={t.email} value={formData.email} onChange={handleChange} />
                    <input type="text" name="phone" placeholder={t.phone} value={formData.phone} onChange={handleChange} />
                    <input type="text" name="position" placeholder={t.position} value={formData.position} onChange={handleChange} />
                    <input type="text" name="projectLink" placeholder={t.projectLink} value={formData.projectLink} onChange={handleChange} />
                    <textarea name="summary" placeholder={t.summary} value={formData.summary} onChange={handleChange} rows="3" wrap='hard'> </textarea>
                    <textarea name="skills" placeholder={t.skills} value={formData.skills} onChange={handleChange} rows="3" wrap='hard'> </textarea>
                    <textarea name="expirience" placeholder={t.expirience} value={formData.expirience} onChange={handleChange} rows="3" wrap='hard'> </textarea>
                    <textarea name="education" placeholder={t.education} value={formData.education} onChange={handleChange} rows="3"  wrap='hard'> </textarea>
                    


                    <div style={{marginTop: '15px'}}>
                     <label style={{fontSize: '14px', fontWeight: 'bold', display: 'block', marginBottom: '8px'}}>{t.chooseTemplate}</label>
                     <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '15px'}}>
                        <div
                        onClick={() => setSelectedTemplate('template1')}
                        style={{ maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template1' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template1' ? '#f0f7ff' : '#fff'}}
                        >
                            <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail1} alt="template" /></div>
                         <b>#1</b>
                        </div>
                      <div
                        onClick={() => setSelectedTemplate('template2')}
                        style={{maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template2' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template2' ? '#f0f7ff' : '#fff'}}
                        >
                             <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail2} alt="template" /></div>
                         <b>#2</b>
                        </div>
                             <div
                        onClick={() => setSelectedTemplate('template3')}
                        style={{maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template3' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template3' ? '#f0f7ff' : '#fff'}}
                        >
                             <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail3} alt="template" /></div>
                         <b>#3</b>
                        </div>
                         <div
                        onClick={() => setSelectedTemplate('template4')}
                        style={{maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template4' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template4' ? '#f0f7ff' : '#fff'}}
                        >
                             <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail4} alt="template" /></div>
                         <b>#4</b>
                        </div>
                         <div
                        onClick={() => setSelectedTemplate('template5')}
                        style={{maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template5' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template5' ? '#f0f7ff' : '#fff'}}
                        >
                             <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail5} alt="template" /></div>
                         <b>#5</b>
                        </div>
                         <div
                        onClick={() => setSelectedTemplate('template6')}
                        style={{maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template6' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template6' ? '#f0f7ff' : '#fff'}}
                        >
                             <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail6} alt="template" /></div>
                         <b>#6</b>
                        </div>
                         <div
                        onClick={() => setSelectedTemplate('template7')}
                        style={{maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template7' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template7' ? '#f0f7ff' : '#fff'}}
                        >
                             <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail7} alt="template" /></div>
                         <b>#7</b>
                        </div>
                         <div
                        onClick={() => setSelectedTemplate('template8')}
                        style={{maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template8' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template8' ? '#f0f7ff' : '#fff'}}
                        >
                             <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail8} alt="template" /></div>
                         <b>#8</b>
                        </div>
                         <div
                        onClick={() => setSelectedTemplate('template9')}
                        style={{maxWidth: '150px', padding: '15px', border: selectedTemplate === 'template9' ? '2px solid #0070f3' : '1px solid #ccc', borderRadius: '6px', cursor: 'pointer', textAlign: 'center', backgroundColor: selectedTemplate === 'template9' ? '#f0f7ff' : '#fff'}}
                        >
                             <div
                            style={{width: '120px', height: '180px', background: '#20ccff'}}
                            ><img src={thumbnail9} alt="template" /></div>
                         <b>#9</b>
                        </div>
                     </div>
                    </div>
                    <button type="button" onClick={handleDovnloadPDF} style={{ padding: '10px', background: '#0070f3', color: "#fff", border: 'none', cursor: 'pointer', fontWeight: 'bold'}}>
                        {t.btnDownload}
                    </button>

                </form>

            </div>

            <div style={{ flex: 1}}>
                <h2>{t.previewTitle}</h2>
                <div ref={printAreaRef}
                style={{
                    border: '1px solid #ddd',
                    width: '100%',
                    maxWidth: '750px',
                    minHeight: '295mm',
                    backgroundColor: '#fff',
                    color: '#333',
                    boxSizing: 'border-box'
                }}
                >
                 < RenderActiveTemplate />
                </div>
            </div>
            {isOpenModal && srcImg && (
                <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 0, 0, 0.6', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1900}}>
                    <div style={{background: '#fff', padding: '20px', borderRadius: '8px', maxWidth: '500px', width: '100%', textAlign: 'center'}}>
                        <h3>{t.photoEditing}</h3>

                        <div style={{maxHeight: '400px', overflowY: 'auto', marginBottom: '15px'}}>
                            <ReactCrop
                            crop={crop}
                            onChange={(c) => setCrop(c)}
                            onComplete={(c) => setCompletedCrop(c)}
                            aspect={4 / 5}
                            circularCrop={false}
                            >
                                <img ref={imgRef} src={srcImg} alt="Crop me" onLoad={onImageLoad}
                                style={{maxWidth: '100%', maxHeight:'350px'}}
                                />
                            </ReactCrop>
                        </div>
                        <div style={{display: 'flex', justifyContent: 'center', gap: '10px'}}>
                            <button type="button" onClick={() => setIsOpenModal(false)}
                                style={{padding: '8px 16px', background: '#ccc', border: 'none', cursor: 'pointer', borderRadius: '4px'}}
                                >{t.abort}</button>
                            <button type="button" onClick={getCroppedImg}
                            style={{padding: '8px 16px', background: '#0070f3', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold'}}
                            >{t.apply}</button>    

                        </div>
                    </div>
                </div>
            )}
        </div>
        </div>
    );
}