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
    summaryTp1: 'Краткая информация о ваших профессиональных достижениях и целях ',
    skillsTitle: 'Навыки ',
    skillsTp1: 'Javascript, React, HTML, CSS ... ',
    expTitle: 'Опыт  работы ',
    expTp1: 'Период работы - Компания - Обязанности и достижения... ',
    eduTitle: 'Образование ',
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
    summaryTp1: 'Brief information about Your professional achievements and goals...',
    skillsTitle: 'Skills ',
    skillsTp1: 'Javascript, React, HTML, CSS ... ',
    expTitle: 'Work expirience',
    expTp1: 'Period - Company - Responsibilities and achievements...',
    eduTitle: 'Education ',
    eduTp1: 'Education institution, Faculty, Year of graduation...',
  }
};
export default function Template8({data, lang}) {
  const t = templateTranslations[lang || 'en'];
return (
      <> <div style={{display: 'flex', fontFamily: 'Arial', minHeight: '295mm'}}>
        <div style={{background: '#212121', color: '#ffffff', width: '40%'}}>
       
                <div style={{padding: "70px 40px", textAlign: 'center'}}>
                {data.avatar && <img src={data.avatar} alt="Avatar" decoding="sync" style={{width: '200px', height: '250px', objectFit: 'cover', border: '3px solid #ffffff'}}/>}
                <div style={{textAlign: 'left'}}>
                <div style={{marginTop:'50px'}}><h2>{t.contact}</h2></div>
                <div style={{marginTop:'20px'}}><h3 style={{background: '#A4300F', textAlign: 'center', color:'#ffffff', lineHeight: '2em'}}>{t.addressTitle}</h3></div>
                <div>{data.address || 'street city-state'}</div>
                <div style={{marginTop:'20px'}}><h3 style={{background: '#A4300F', textAlign: 'center', color:'#ffffff', lineHeight: '2em'}}>{t.emailTitle}</h3></div>
                <div>{data.email || 'email@example.com'}</div>
                <div style={{marginTop:'20px'}}><h3 style={{background: '#A4300F', textAlign: 'center', color:'#ffffff', lineHeight: '2em'}}>{t.phoneTitle}</h3></div>
                <div>{data.phone || '+0 (000) 000-00-00'}</div>
                <div style={{marginTop:'20px'}}><h3 style={{background: '#A4300F', textAlign: 'center', color:'#ffffff', lineHeight: '2em'}}>{t.projectLinkTitle}</h3></div>
                <div>{data.projectLink || '://github.com'}</div>
                    <div style={{marginBottom: '20px'}}>
                      <h3 style={{background: '#A4300F', textAlign: 'center', color:'#ffffff', lineHeight: '2em'}}>{t.skillsTitle}</h3>
                      <p  style={{whiteSpace: 'pre-line'}}>{data.skills || t.skillsTp1}</p>
                    </div>    
                </div>
                </div>
        </div>
        <div style={{padding: "80px 40px", background: '#ffffff', color: '#212121', width: "100%"}}>
                    <h1 style={{textAlign: 'center', color: '#A4300F', fontSize:'50px'}}>{data.fullName || t.nameTp1}</h1>             
                          <div style={{
                      width: '100%',
                      height: '3px',
                      background: '#A4300F',
                    }}></div>
                    <h2 style={{textAlign: 'center'}}><i>{data.position || t.posTp1}</i></h2>
                    <section style={{margin: '50px 0 50px'}}>
                      <h3 style={{background: '#A4300F', textAlign: 'center', color:'#ffffff', lineHeight: '2em'}}>{t.summaryTitle}</h3>
                       <div style={{height: '2px', background:'#ffff'}}></div>
                      <p style={{lineHeight: '1.5', whiteSpace: 'pre-line'}}>{data.summary || t.summaryTp1}</p>
                    </section>
                   
                     <section style={{marginBottom: '50px'}}>
                      <h3 style={{background: '#A4300F', textAlign: 'center', color:'#ffffff', lineHeight: '2em'}}>{t.expTitle}</h3>
                       <div style={{height: '2px', background:'#ffff'}}></div>
                      <p style={{whiteSpace: 'pre-line'}}>{data.expirience || t.expTp1}</p>
                    </section>
                     <section style={{marginBottom: '20px'}}>
                      <h3 style={{background: '#A4300F', textAlign: 'center', color:'#ffffff', lineHeight: '2em'}}>{t.eduTitle}</h3>
                       <div style={{height: '2px', background:'#ffff'}}></div>
                      <p style={{whiteSpace: 'pre-line'}}>{data.education || t.eduTp1}</p>
                    </section>       
        </div>
      </div>
        </>
)
}

