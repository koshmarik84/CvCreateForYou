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
export default function Template9({data, lang}) {
  const t = templateTranslations[lang || 'en'];
return (
      <> <div style={{display: 'flex', fontFamily: 'Arial', minHeight: '295mm'}}>
        <div style={{background: '#6C999A', color: '#ffffff', width: '40%'}}>
       
                <div style={{padding: "110px 40px 0 40px", textAlign: 'center'}}>
                {data.avatar && <img src={data.avatar} alt="Avatar" decoding="sync" style={{width: '120px', height: '150px', objectFit: 'cover', border: '2px solid #ffffff'}}/>}
                <div style={{textAlign: 'left'}}>
                <div style={{marginTop:'50px'}}><h2>{t.contact}</h2></div>
                <div style={{marginTop:'20px'}}><h3>{t.addressTitle}</h3></div>
                <div>{data.address || 'street city-state'}</div>
                <div style={{marginTop:'20px'}}><h3>{t.emailTitle}</h3></div>
                <div>{data.email || 'email@example.com'}</div>
                <div style={{marginTop:'20px'}}><h3>{t.phoneTitle}</h3></div>
                <div>{data.phone || '+0 (000) 000-00-00'}</div>
                <div style={{marginTop:'20px'}}><h3>{t.projectLinkTitle}</h3></div>
                <div>{data.projectLink || '://github.com'}</div>
                    <div style={{marginBottom: '20px'}}>
                      <h3>{t.skillsTitle}</h3>
                      <p  style={{whiteSpace: 'pre-line'}}>{data.skills || t.skillsTp1}</p>
                    </div>    
                </div>
                </div>
        </div>
        <div style={{padding: "80px 0 0 0", background: '#ffffff', color: '#000000', width: "100%"}}>
          <div style={{background: '#EBCBBB', padding: '40px'}}>          
                    <h1>{data.fullName || t.nameTp1}</h1>             
                    <h2><i>{data.position || t.posTp1}</i></h2>
          </div>
          <div style={{padding: '0 40px'}}>
                    <section style={{margin: '50px 0 50px'}}>
                      <h3>{t.summaryTitle}</h3>
                       <div style={{height: '2px', background:'#ffff'}}></div>
                      <p style={{lineHeight: '1.5', whiteSpace: 'pre-line'}}>{data.summary || t.summaryTp1}</p>
                    </section>
                   
                     <section style={{marginBottom: '50px'}}>
                      <h3>{t.expTitle}</h3>
                       <div style={{height: '2px', background:'#ffff'}}></div>
                      <p style={{whiteSpace: 'pre-line'}}>{data.expirience || t.expTp1}</p>
                    </section>
                     <section style={{marginBottom: '20px'}}>
                      <h3>{t.eduTitle}</h3>
                       <div style={{height: '2px', background:'#ffff'}}></div>
                      <p style={{whiteSpace: 'pre-line'}}>{data.education || t.eduTp1}</p>
                    </section>       
          </div>
        </div>
      </div>
        </>
)
}

