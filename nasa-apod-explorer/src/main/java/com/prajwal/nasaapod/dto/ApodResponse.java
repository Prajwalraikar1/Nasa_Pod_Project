package com.prajwal.nasaapod.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class ApodResponse {
    private String date;
    private String title;
    private String explanation;
    private String url;
    private String hdurl;
    private String media_type;
    private String copyright;
	public String getDate() {
		return date;
	}
	public void setDate(String date) {
		this.date = date;
	}
	public String getTitle() {
		return title;
	}
	public void setTitle(String title) {
		this.title = title;
	}
	public String getExplanation() {
		return explanation;
	}
	public void setExplanation(String explanation) {
		this.explanation = explanation;
	}
	public String getUrl() {
		return url;
	}
	public void setUrl(String url) {
		this.url = url;
	}
	public String getHdurl() {
		return hdurl;
	}
	public void setHdurl(String hdurl) {
		this.hdurl = hdurl;
	}
	public String getMedia_type() {
		return media_type;
	}
	public void setMedia_type(String media_type) {
		this.media_type = media_type;
	}
	public String getCopyright() {
		return copyright;
	}
	public void setCopyright(String copyright) {
		this.copyright = copyright;
	}
	public ApodResponse(String date, String title, String explanation, String url, String hdurl, String media_type,
			String copyright) {
		super();
		this.date = date;
		this.title = title;
		this.explanation = explanation;
		this.url = url;
		this.hdurl = hdurl;
		this.media_type = media_type;
		this.copyright = copyright;
	}
    
    
}
