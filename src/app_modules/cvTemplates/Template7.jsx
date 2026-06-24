import React from "react"
const templateTranslations = {
  ru: {
    contact: 'Контактная информация',
    addressTitle: 'Адрес',
    emailTitle: 'Email',
    phoneTitle: 'Телефон',
    projectLinkTitle: 'ссылки на соцсети',
    nameTp1: 'Имя фамилия',
    posTp1: 'Желаемая должность',
    summaryTitle: 'О себе ',
    summaryTp1: 'Краткая информация о ваших профессиональных достижениях и целях',
    skillsTitle: 'Навыки ',
    skillsTp1: 'Javascript, React, HTML, CSS ... ',
    expTitle: 'Опыт  работы ',
    expTp1: 'Период работы - Компания - Обязанности и достижения... ',
    eduTitle: 'Образование',
    eduTp1: 'Учебное заведение, Факультет, Год окончания... ',
  },
  en: {
    contact: 'Contact', 
      addressTitle: 'Address',
    emailTitle: 'Email',
    phoneTitle: 'Phone',
    projectLinkTitle: 'Socilal media',
    nameTp1: 'Jon Doe',
    posTp1: 'Desired Position',
    summaryTitle: 'Summary ',
    summaryTp1: 'Brief information about Your professional achievements and goals... ',
    skillsTitle: 'Skills ',
    skillsTp1: 'Javascript, React, HTML, CSS ... ',
    expTitle: 'Work expirience ',
    expTp1: 'Period - Company - Responsibilities and achievements... ',
    eduTitle: 'Education ',
    eduTp1: 'Education institution, Faculty, Year of graduation... ',
  }
};
export default function Template7({data, lang}) {
  const t = templateTranslations[lang || 'en'];
return (
      <>
      <div style={{minHeight: '295mm'}}>
      <div style={{
        background: '#695453',
        width: '100%',
        height: '180px',
        padding: '30px 0 0 0',
        display: 'flex'
      }}>
<div style={{width: '40%', paddingLeft: '40px', position: 'relative'}}>
                {data.avatar && <img src={data.avatar} alt="Avatar" decoding="sync" style={{width: '200px', height: '250px', objectFit: 'cover', border: '3px solid #ffffff', zIndex: '999', position: 'absolute', top: '50px', left: '35px'}}/>}
</div>
        <div style={{color: '#CEA5AB', paddingTop: '30px', textAlign: 'center'}}>
            <h1><b>{data.fullName || t.nameTp1}</b></h1>
            <h2><i>{data.position || t.posTp1}</i></h2>
        </div>
      </div>
      <div style={{
        display: 'flex'
      }}>
            <div style={{ width: '30%', padding: '140px 20px 0 40px', background: '#DDA9AB'}}>
            <div>
                 <div style={{marginTop:'20px'}}><h2>{t.contact}</h2></div>
                <div style={{marginTop:'20px'}}><h3>{t.addressTitle}</h3></div>
                     <div style={{
                      width: '100%',
                      height: '1px',
                      background: 'gray',
                    }}></div>
                <div>{data.address || 'street city-state'}</div>
                <div style={{marginTop:'20px'}}><h3>{t.emailTitle}</h3></div>
                     <div style={{
                      width: '100%',
                      height: '1px',
                      background: 'gray',
                    }}></div>
                <div>{data.email || 'email@example.com'}</div>
                <div style={{marginTop:'20px'}}><h3>{t.phoneTitle}</h3></div>
                     <div style={{
                      width: '100%',
                      height: '1px',
                      background: 'gray',
                    }}></div>
                <div>{data.phone || '+0 (000) 000-00-00'}</div>
                <div style={{marginTop:'20px'}}><h3>{t.projectLinkTitle}</h3></div>
                     <div style={{
                      width: '100%',
                      height: '1px',
                      background: 'gray',
                    }}></div>
                <div>{data.projectLink || '://github.com'}</div>
                    <div style={{marginBottom: '20px'}}>
                      <h3>{t.skillsTitle}</h3>
                           <div style={{
                      width: '100%',
                      height: '1px',
                      background: 'gray',
                    }}></div>
                      <p style={{whiteSpace: 'pre-line'}}>{data.skills || t.skillsTp1}</p>
                    </div>    
                </div>
            </div>
            <div style={{padding: '80px 20px 0 20px', minHeight: '218mm'}}>
                  
                  
                    <section style={{marginBottom: '50px'}}>
                      <h3>{t.summaryTitle}</h3>
                        <div style={{
                      width: '100%',
                      height: '1px',
                      background: 'gray',
                    }}></div>
                      <p style={{whiteSpace: 'pre-line', lineHeight: '1.5'}}>{data.summary || t.summaryTp1}</p>
                    </section>
                   
                     <section style={{marginBottom: '50px'}}>
                      <h3>{t.expTitle}</h3>
                        <div style={{
                      width: '100%',
                      height: '1px',
                      background: 'gray',
                    }}></div>
                      <p style={{whiteSpace: 'pre-line'}}>{data.expirience || t.expTp1}</p>
                    </section>
                     <section>
                      <h3>{t.eduTitle}</h3>
                        <div style={{
                      width: '100%',
                      height: '1px',
                      background: 'gray',
                    }}></div>
                      <p style={{whiteSpace: 'pre-line'}}>{data.education || t.eduTp1}</p>
                    </section>       
            </div>
      </div>
      </div>
        </>
)
}
