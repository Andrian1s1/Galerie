// Interfața albumului cu 20 poze de masini (titlu + an). Folosim URL-uri specifice pentru main + thumb.
const images = [
    {src: 'https://www.automobile-propre.com/wp-content/uploads/2021/02/Tesla-Model-S-Audi-e-Tron-GT-04.jpeg', thumb: 'https://source.unsplash.com/400x225/?tesla-model-s,car', title:'Tesla Model S', year:2020},
    {src: 'https://www.largus.fr/images/images/ferrari-f8-tributo-01-1.jpg', thumb: 'https://source.unsplash.com/400x225/?ferrari-f8,car', title:'Ferrari F8', year:2019},
    {src: 'https://eurorentcars.md//storage/2024/07/12/8b83e19f735acdb346a2f4767886040879bcc8b9.jpg', thumb: 'https://source.unsplash.com/400x225/?mercedes-s-class,luxury-car', title:'Mercedes S-Class', year:2021},
    {src: 'https://www.topgear.com/sites/default/files/2023/07/24Mustang_Media_drive%20LA_23.jpg', thumb: 'https://source.unsplash.com/400x225/?ford-mustang,classic-car', title:'Ford Mustang', year:1967},
    {src: 'https://www.thedrive.com/wp-content/uploads/images-by-url-td/content/2021/09/IMG_2919-1.jpg?quality=85', thumb: 'https://source.unsplash.com/400x225/?lamborghini-huracan,supercar', title:'Lamborghini Huracán', year:2022},
    {src: 'https://www.supercarclub.pl/wp-content/uploads/2021/11/Porsche-911-992-TurboS.jpg', thumb: 'https://source.unsplash.com/400x225/?porsche-911,car', title:'Porsche 911', year:2020},
    {src: 'https://i.gaw.to/content/photos/33/12/331253_2018_Nissan_LEAF.jpg', thumb: 'https://source.unsplash.com/400x225/?nissan-leaf,electric-car', title:'Nissan Leaf', year:2018},
    {src: 'https://www.cnet.com/a/img/resize/b5ec61eb37a8a4384650cbeff836962ce2e088b3/hub/2016/07/29/cb8f6017-bde5-47e5-ad45-26032b99df50/2016-mazda-mx-5-miata-long-term-1.jpg?auto=webp&fit=crop&height=675&width=1200', thumb: 'https://source.unsplash.com/400x225/?mazda-mx-5,convertible', title:'Mazda MX-5', year:2016},
    {src: 'https://bringatrailer.com/wp-content/uploads/2022/08/1970_volkswagen_beetle_dsc6386-25206.jpg', thumb: 'https://source.unsplash.com/400x225/?volkswagen-beetle,vintage-car', title:'Volkswagen Beetle', year:1970},
    {src: 'https://carsguide-res.cloudinary.com/image/upload/c_fit,h_841,w_1490,f_auto,t_cg_base/v1/editorial/story/hero_image/2019-audi-a6-sedan-grey-1001x565-(2).jpg', thumb: 'https://source.unsplash.com/400x225/?audi-a6,sedan', title:'Audi A6', year:2019},
    {src: 'https://cdn.motor1.com/images/mgl/RPrgg/s3/bmw-m4-competition-kith-design-study-edition-lead-image.jpg', thumb: 'https://source.unsplash.com/400x225/?bmw-m4,coupe', title:'BMW M4', year:2021},
    {src: 'https://news.dupontregistry.com/wp-content/uploads/2017/01/Jeep-Wrangler-Hard-Rock-Feature.jpg', thumb: 'https://source.unsplash.com/400x225/?jeep-wrangler,offroad', title:'Jeep Wrangler', year:2017},
    {src: 'https://images.ctfassets.net/c9t6u0qhbv9e/2020FordF150TestDriveReviewsummary/68de8f70fc496a0a06d83edecd9f328d/2020_Ford_F-150_Test_Drive_Review_summaryImage.jpeg', thumb: 'https://source.unsplash.com/400x225/?ford-f150,pickup', title:'Ford F-150', year:2020},
    {src: 'https://miro.medium.com/1*WBPq0AJ8LDrHe5uvymsTZA.jpeg', thumb: 'https://source.unsplash.com/400x225/?toyota-camry,family-car', title:'Toyota Camry', year:2018},
    {src: 'https://autonxt.net/wp-content/uploads/2015/12/2016-Toyota-Prius-1.jpg', thumb: 'https://source.unsplash.com/400x225/?toyota-prius,hybrid', title:'Toyota Prius', year:2016},
    {src: 'https://media.ed.edmunds-media.com/mini/cooper/2015/oem/2015_mini_cooper_2dr-hatchback_john-cooper-works_fq_oem_3_1600.jpg', thumb: 'https://source.unsplash.com/400x225/?mini-cooper,city-car', title:'Mini Cooper', year:2015},
    {src: 'https://issimi-vehicles-cdn.b-cdn.net/publicamlvehiclemanagement/VehicleDetails/95/1.jpg?width=3840&quality=75', thumb: 'https://source.unsplash.com/400x225/?range-rover,luxury-suv', title:'Range Rover', year:2022},
    {src: 'https://parkers-images.bauersecure.com/wp-images/22225/cut-out/1200x800/050-audi-e-tron-gt_review.jpg?mode=max&quality=90&scale=down', thumb: 'https://source.unsplash.com/400x225/?audi-e-tron-gt,concept-car', title:'Audi e-tron GT', year:2021},
    {src: 'https://bringatrailer.com/wp-content/uploads/2022/11/1971_dodge_challenger_1971_dodge_challenger_cf067db6-cfc7-4b93-a343-c2076e2dbdc1-oclccn-44817-58106.jpg', thumb: 'https://source.unsplash.com/400x225/?dodge-challenger,muscle-car', title:'Dodge Challenger', year:1971},
    {src: 'https://motorsactu.com/wp-content/uploads/2020/02/200817_2020_Civic_Type_R_GT.jpg', thumb: 'https://source.unsplash.com/400x225/?honda-civic,compact', title:'Honda Civic', year:2020}
];

let current = 0;
const mainImage = document.getElementById('mainImage');
const caption = document.getElementById('caption');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const thumbs = document.getElementById('thumbnails');
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');

function buildThumbnails(){
    thumbs.innerHTML = '';
    images.forEach((img, i) =>{
        const t = document.createElement('img');
        // use source.unsplash with small size by appending query (source returns matching image)
        t.src = img.src.replace('/1600x900/','/400x225/');
        t.className = 'thumb' + (i===current? ' active':'');
        t.alt = img.title + ' ('+img.year+')';
        t.addEventListener('click', ()=>{ showImage(i); });
        thumbs.appendChild(t);
    });
}

function showImage(i){
    current = (i + images.length) % images.length;
    mainImage.src = images[current].src;
    mainImage.alt = images[current].title;
    const captionTitle = document.getElementById('captionTitle');
    const captionYear = document.getElementById('captionYear');
    captionTitle.textContent = images[current].title;
    captionYear.textContent = images[current].year + ' • ' + (current+1) + '/' + images.length;
    // update thumbs
    document.querySelectorAll('.thumb').forEach((el, idx)=>{
        el.classList.toggle('active', idx===current);
    });
}

function next(){ showImage(current+1); }
function prev(){ showImage(current-1); }

prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);

// keyboard support
document.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowRight') next();
    if(e.key === 'ArrowLeft') prev();
});

// menu toggle for small screens
menuBtn.addEventListener('click', ()=>{
    menu.classList.toggle('open');
});

// click outside to close menu
document.addEventListener('click', (e)=>{
    if(!menu.contains(e.target) && !menuBtn.contains(e.target)) menu.classList.remove('open');
});

// initialize
buildThumbnails();
showImage(0);

// Optional: autoplay every 6s (can be disabled)
let autoplay = setInterval(()=>{ showImage(current+1); }, 6000);
// pause on hover
const albumCard = document.querySelector('.album-card');
if(albumCard){
    albumCard.addEventListener('mouseenter', ()=>clearInterval(autoplay));
    albumCard.addEventListener('mouseleave', ()=>{ autoplay = setInterval(()=>{ showImage(current+1); }, 6000); });
}
