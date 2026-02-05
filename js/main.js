// 1. Data Arrays (Data-driven Rendering)
const reconstructionStages = [
    { id: 1, title: "فحص المبنى", img: "assets/images/Building inspection.jpg", desc: "تقييم أولي لسلامة القواعد والجدران." },
    { id: 2, title: "التخطيط الهندسي", img: "assets/images/Architectural blueprints.jpg", desc: "إعداد المخططات اللازمة لإعادة البناء." },
    { id: 3, title: "إزالة الركام", img: "assets/images/Excavator construction.jpg", desc: "تنظيف الموقع وتجهيزه للعمليات الإنشائية." },
    { id: 4, title: "أعمال البناء", img: "assets/images/Building brick wall.jpg", desc: "مرحلة التنفيذ الفعلي وصب الخرسانة والبناء." }
];
const engineers = [
    { name: "م. أحمد علي", specialty: "إنشائي", img: "https://via.placeholder.com/150" },
    { name: "م. سارة محمود", specialty: "معماري", img: "https://via.placeholder.com/150" },
    { name: "م. خالد حسن", specialty: "كهرباء", img: "https://via.placeholder.com/150" }
];

$(document).ready(function() {
    
    // 2. Loop to render Stages
    reconstructionStages.forEach(stage => {
        $('#timeline-container').append(`
            <div class="col-md-3">
                <div class="card p-4 timeline-card shadow-sm mb-3" onclick="showStage(${stage.id})">
                    <h5>${stage.id}. ${stage.title}</h5>
                </div>
            </div>
        `);
    });

    // 3. Loop to render Engineers
    engineers.map(eng => {
        $('#engineers-list').append(`
            <div class="col-md-4 mb-4">
                <div class="card engineer-card shadow">
                    <img src="${eng.img}" class="card-img-top">
                    <div class="card-body text-center">
                        <h5>${eng.name}</h5>
                        <p class="text-muted">${eng.specialty}</p>
                        <button class="btn btn-outline-primary btn-sm">تواصل الآن</button>
                    </div>
                </div>
            </div>
        `);
    });

    // 4. Form Submit Event
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        alert('شكراً لتواصلك معنا، سيتم الرد عليك قريباً!');
        $(this).trigger("reset");
    });
});

// 5. DOM Manipulation & jQuery Fade Effect
function showStage(id) {
    const stage = reconstructionStages.find(s => s.id === id);
    
    // jQuery Fade Out/In effect
    $('#stage-details').fadeOut(300, function() {
        $('#stage-title').text(stage.title);
        $('#stage-desc').text(stage.desc);
        $(this).fadeIn(500);
    });
}