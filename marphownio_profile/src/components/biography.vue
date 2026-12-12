<script setup>
import list_item from './list_item.vue'
import mini_list_item from './mini_list_item.vue'
import essay from './essay.vue'
import project from './project.vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const biography = ref(null)
let observer

onMounted(() => {
    const sections = biography.value?.querySelectorAll(':scope > .one_col, :scope > .two_col') ?? []

    if (!('IntersectionObserver' in window)) {
        sections.forEach((section) => section.classList.add('is-visible'))
        return
    }

    observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
        })
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' })

    sections.forEach((section) => observer.observe(section))
})

onBeforeUnmount(() => observer?.disconnect())

</script>
<template>
    <div id="Biography" ref="biography">
        <div class="one_col">
            <div class="title1 headcolorcontrol">Biography</div>
            <div class="content">
                I am a PhD student at the <a class="aneedcolor" href="https://secsys.fudan.edu.cn">System Software and Security Lab</a> of the <a class="aneedcolor" href="https://cs.fudan.edu.cn">School of Computer Science and Artificial Intelligence</a>, <a class="aneedcolor" href="https://www.fudan.edu.cn/">Fudan University</a>, advised by <a class="aneedcolor" href="https://ghong.site/">Prof. Geng Hong</a> and <a class="aneedcolor" href="https://min-yang-fudan.github.io">Prof. Min Yang</a>. Besides, I am co-supervised by <a class="aneedcolor" href="https://ravensanstete.github.io/en/">Prof. Xudong Pan</a> through a joint PhD program at <a class="aneedcolor" href="https://www.sii.edu.cn/">Shanghai Innovation Institute (SII)</a>.
            </div>
        </div>
        <div class="two_col">
            <div class="one_col">
                <div class="title2">Education</div>
                <list_item class="list_item" msg="Ph.D. Student in Cyberspace Security and Artificial Intelligence" icon_type="2"/>
                <mini_list_item class="mini_list_item" msg="2026 – Present, Shanghai Innovation Institute & Fudan University" icon_type="0"/>
                <list_item class="list_item" msg="M.E. in Cyberspace Security" icon_type="2"/>
                <mini_list_item class="mini_list_item" msg="Sep. 2024 – 2026, Fudan University" icon_type="0"/>
                <mini_list_item class="mini_list_item" msg="*Transferred to the Ph.D. program in 2026" icon_type="0"/>
                <list_item class="list_item" msg="B.E. in Software Engineering" icon_type="2"/>
                <mini_list_item class="mini_list_item" msg="Sep. 2020 – Jun. 2024, Fudan University" icon_type="0"/>
            </div>
            <div class="one_col">
                <div class="title2">Research Interests</div>
                <list_item class="list_item" msg="Cybercrime" icon_type="1"/>
                <list_item class="list_item" msg="AI for Cybersecurity" icon_type="1"/>
                <list_item class="list_item" msg="AI Safety" icon_type="1"/>
            </div>
        </div>
        <div class="one_col">
            <div class="title2">News<router-link to="/news" class="title_ref" >&nbsp;&nbsp; >> More</router-link></div>
            <div class="content">
                <list_item class="list_item" icon_type="4">
                    AgentCyberRange supports the <a class="aneedcolor" href="https://mp.weixin.qq.com/s/T8n-ueUDwNlQVamfQrMt_w">Alibaba Agent Attack and Defense Challenge</a>. Welcome to participate!
                </list_item>
                <mini_list_item class="mini_list_item" msg="Dec. 12, 2026, Shanghai, China" icon_type="0"/>
                <list_item class="list_item" msg="Started my new PhD journey." icon_type="4"/>
                <mini_list_item class="mini_list_item" msg="Aug. 31, 2026, Shanghai, China" icon_type="0"/>
                <list_item class="list_item" msg="Completed the application and will be enrolled in a co-supervised PhD program at SII this September." icon_type="4"/>
                <mini_list_item class="mini_list_item" msg="Feb. 2026, Shanghai, China" icon_type="0"/>
                <list_item class="list_item" msg="Attended the ACM WWW'25 and gave oral presentation & poster." icon_type="4"/>
                <mini_list_item class="mini_list_item" msg="May 2025, Sydney, Australia" icon_type="0"/>
                <!-- <list_item class="list_item" msg="Honored to find our paper has been accepted as an oral presentation at WWW'25!" icon_type="4"/>
                <mini_list_item class="mini_list_item" msg="Jan. 2025, Shanghai, China" icon_type="0"/>
                <list_item class="list_item" msg="Graduated and obtained Bachelor Degree of Engineering." icon_type="4"/>
                <list_item class="list_item" msg="2024/06, Shanghai, China" icon_type="0"/> 
                <list_item class="list_item" msg="Won the Grand Prize in the 18th 'Challenge Cup' National Competition." icon_type="4"/>
                <mini_list_item class="mini_list_item" msg="2023/11, Guiyang, China" icon_type="0"/> -->
            </div>
        </div>

        <div class="one_col">
            <div class="title1" id="publication">Publications</div>
            <div class="content">
                <essay
                    img_url="/images/papers/agent-cyber-range.png"
                    title="AgentCyberRange: Benchmarking Frontier AI Systems in Realistic Cyber Ranges"
                    year="2026"
                    authors="Fengyu Liu, Jiarun Dai, Yihe Fan, <b class='tuchu'>Wuyuao Mai</b>, Xudong Pan, Ziao Li, Qiyi Zhang, Zheng Lou, Yuan Zhang, Geng Hong, and Min Yang"
                    conference="arXiv:2606.14295"
                    arxiv_url="https://arxiv.org/abs/2606.14295"
                    site_url="https://agentcyberrange.io/"
                    code_url="https://github.com/AgentCyberRange"
                    />
                <essay
                    img_url="/images/papers/shell-or-nothing.png"
                    title="Shell or Nothing: Real-World Benchmarks and Memory-Activated Agents for Automated Penetration Testing"
                    year="2025"
                    authors="<b class='tuchu'>Wuyuao Mai*</b>, Geng Hong*, Qi Liu, Jinsong Chen, Jiarun Dai, Xudong Pan, Yuan Zhang, and Min Yang"
                    conference="arXiv:2509.09207"
                    arxiv_url="https://arxiv.org/abs/2509.09207"
                    code_url="https://github.com/Marphownio/TermiAgent/"
                    />
                <essay
                    img_url="/images/papers/usebench.png"
                    title="You Can't Eat Your Cake and Have It Too: The Performance Degradation of LLMs with Jailbreak Defense" 
                    year="2025"
                    authors="<b class='tuchu'>Wuyuao Mai*</b>, Geng Hong*, Pei Chen, Xudong Pan, Baojun Liu, Yuan Zhang, Haixin Duan, Min Yang"
                    conference="Proceedings of the ACM on Web Conference 2025 (WWW'25, CCF-A)"
                    pdf_url="www25_usebench.pdf"
                    code_url="https://github.com/Marphownio/USEBench"
                    doi_url="https://doi.org/10.1145/3696410.3714632"
                    BibTex="@inproceedings{mai2025usebench,</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    author    = {Wuyuao Mai and Geng Hong and Pei Chen and Xudong Pan and Baojun Liu and Yuan Zhang and Haixin Duan and Min Yang},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    title     = {You Can’t Eat Your Cake and Have It Too: The Performance Degradation of LLMs with Jailbreak Defense},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    booktitle = {Proceedings of the ACM Web Conference 2025 (WWW '25)},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    year      = {2025},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    month     = {April 28--May 2},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    location  = {Sydney, NSW, Australia},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    publisher = {ACM},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    address   = {New York, NY, USA},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    pages     = {12},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    doi       = {10.1145/3696410.3714632}</br>
                    }"/>
                <essay
                    img_url="/images/papers/repseo.png"
                    title="Exposing the Hidden Layer: Software Repositories in the Service of SEO Manipulation" 
                    year="2024"
                    authors="Mengying Wu*, Geng Hong*, <b class='tuchu'>Wuyuao Mai</b>, Xinyi Wu, Lei Zhang, Yingyuan Pu, Huajun Chai, Lingyun Ying, Haixin Duan, and Min Yang"
                    conference="The IEEE/ACM 47th International Conference on Software Engineering (IEEE/ACM ICSE'25, CCF-A)"
                    pdf_url="icse25_repseo.pdf"
                    code_url="https://github.com/Marphownio/RepSEO_Classifier"
                    doi_url="https://doi.org/10.1109/ICSE55347.2025.00147"
                    BibTex="@inproceedings{wu2025seo,</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    author    = {Mengying Wu and Geng Hong and Wuyuao Mai and Xinyi Wu and Lei Zhang and Yingyuan Pu and Huajun Chai and Lingyun Ying and Haixin Duan and Min Yang},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    title     = {Exposing the Hidden Layer: Software Repositories in the Service of SEO Manipulation},</br>&nbsp;&nbsp;&nbsp;&nbsp;
                    year      = {2025}, </br>&nbsp;&nbsp;&nbsp;&nbsp;
                    booktitle = {Proceedings of the IEEE/ACM 47th International Conference on Software Engineering},</br>
                }"/>
            </div>
        </div>
        <div class="one_col">
            <div class="title1" id="project">Projects</div>
            <div class="content">
                <project
                    img_url="/images/nvwa.png"
                    title="One Step from Silicon Life: Autonomous AI Agents Capable of Uncontrolled Self-Proliferation"
                    authors="Geng Hong*, Xudong Pan*, Jiarun Dai*, Jiaqi Luo, <b class='tuchu'>Wuyuao Mai</b>, Min Yang"
                    year="2026, Nuwa Project, Technical Report"
                    description="Nuwa studies frontier AI risks, agent safety, autonomy risks, deception, scheming, and loss-of-control. Supported by Whitzard, Nuwa develops open evaluation frameworks, benchmarks, technical notes, and governance evidence for safe and controllable AI."
                    pdf_url="nvwa.pdf"
                    code_url="https://github.com/WhitzardAgent/NVWA-Project"
                    homepage_url="https://whitzard.tech/nuwa/"
                    />
            </div>
        </div>
        <div class="one_col">
            <div class="title1">Services</div>
            <div class="content">
                <list_item class="list_item" msg="Reviewer for IEEE Transactions on Dependable and Secure Computing" icon_type="4"/>
                <mini_list_item class="mini_list_item" msg="IEEE TDSC, CCF-A" icon_type="0"/>
                <list_item class="list_item" msg="Teaching Assistant for the Undergraduate Course Fundamentals of Deep Learning" icon_type="4"/>
                <mini_list_item class="mini_list_item" msg="Spring 2025 - Fall 2025" icon_type="0"/>
                
            </div>
        </div>
        <div class="one_col" id="blog">
            <div class="title1">Blogs<router-link to="/blogs" class="title_ref" >&nbsp;&nbsp; >> More</router-link></div>
            <div class="content">
                <list_item class="list_item" msg="A collection of my blogs, will be continuously updated." icon_type="4"/>
                <mini_list_item class="mini_list_item" msg="Musings, travel logs, notes, and technical documentation." icon_type="0"/>
            </div>
        </div>
    </div>
    <div class="spacer-2"></div>
    
</template>



<style>

.aneedcolor{
    color: var(--need-a-color);
}
#Biography{
    width: 85%;
    font-family: Georgia, "Times New Roman", serif;
    border: none;
    color: var(--text-color);
}
#Biography > .one_col,
#Biography > .two_col {
    opacity: 0;
    transform: translateY(0.1rem);
    transition: opacity 0.55s ease, transform 0.55s ease;
}
#Biography > .one_col.is-visible,
#Biography > .two_col.is-visible {
    opacity: 1;
    transform: translateY(0);
}
.title1{
    font-weight: 600;
    font-size: 0.2rem;
    margin-bottom: 0.1rem;
    margin-top: 0.1rem;
    color: var(--head-color);
}
#blog{
    margin-top: 0.15rem;
}
.title2{
    font-weight: 600;
    font-size: 0.15rem;
    margin-bottom: 0.1rem;
    margin-top: 0.1rem;
    color: var(--head-color);
}
.content{
    width: 100%;
    font-size: 0.11rem;
    line-height:0.18rem;
}
.two_col{
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    align-items:flex-start;
    gap: 0.14rem;
}
.two_col > .one_col:first-child{
    flex: 1.45;
}
.two_col > .one_col:last-child{
    flex: 1;
}
.one_col{
    width: 100%;
}
.title_ref{
    font-weight:500;
    font-size: 0.1rem;
    opacity:0.8;
}
.list_item{
    font-family: Georgia, "Times New Roman", serif;
    font-size: 0.11rem;
    line-height: 0.15rem;
}
.mini_list_item{
    font-size: 0.11rem;
}

a{
    text-decoration:none;
    color: var(--a-color);
}
.spacer-2 {
  height: 0.3rem; /* 2 行 */
  display: none;
}

#publication{
    margin-top: 0.25rem;
}
#project{
    margin-top: 0.25rem;
}

@media (max-width: 850px) {
.spacer-2 {
  height: 0.3rem; /* 2 行 */
  display:block;
}
#publication{
    margin-top: 0.05rem;
}
#project{
    margin-top: 0.05rem;
}
.two_col{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items:flex-start;
    gap: 0;
}
.title1{
    font-weight: 600;
    font-size: 0.17rem;
    margin-bottom: 0.1rem;
    margin-top: 0.1rem;
}
.title2{
    font-weight: 600;
    font-size: 0.13rem;
    margin-bottom: 0.08rem;
    margin-top: 0.08rem;
}
.content{
    width: 100%;
    font-size: 0.11rem;
    line-height:0.15rem;
}
#Biography{
    width: 90%;
    border-top: 0.01rem solid #D8C4B68D;
    }
}

@media (prefers-reduced-motion: reduce) {
#Biography > .one_col,
#Biography > .two_col {
    opacity: 1;
    transform: none;
    transition: none;
}
}

</style>
